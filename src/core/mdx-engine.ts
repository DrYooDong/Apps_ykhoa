/**
 * CliniPortal 2.0 — MDX Engine (TypeScript Native)
 * Path: src/core/mdx-engine.ts
 * 
 * Bộ phân tích và chuyển đổi MDX sang HTML chuẩn hóa không cần thư viện ngoài:
 * - Trích xuất và xác thực Frontmatter YAML (bao gồm danh sách lồng nhau sections, pillars, clinicalPearls, metrics)
 * - Chuyển đổi Markdown semantics (Headings có custom ID {#sec-X}, Tables, Lists, Quotes, KaTeX Math)
 * - Tự động nạp và chuyển đổi MDX Custom Components với dữ liệu động:
 *   + <EpiTriangle ... />
 *   + <EpiAlert type="..." title="...">...</EpiAlert>
 *   + <EpiPillarsNav ... />
 *   + <EpiVectorTable ... />
 *   + <PhysioAlert ... />
 *   + <PhysioQuickNav ... />
 *   + <PhysioFeedbackLoop ... />
 *   + <BiochemAlert ... />
 *   + <BiochemQuickNav ... />
 *   + <PathoAlert ... />
 *   + <PathoQuickNav ... />
 */

import { renderEpiTriangle } from '../content/basic-medical/epidemiology/components/EpiTriangle';
import type { EpiTriangleProps, EpiTriangleNode } from '../content/basic-medical/epidemiology/components/EpiTriangle';
import { renderEpiTransmissionCycle } from '../content/basic-medical/epidemiology/components/EpiTransmissionCycle';
import type { EpiTransmissionCycleProps } from '../content/basic-medical/epidemiology/components/EpiTransmissionCycle';
import { renderEpiAlert } from '../content/basic-medical/epidemiology/components/EpiAlert';
import { renderEpiPillarsNav } from '../content/basic-medical/epidemiology/components/EpiPillarsNav';
import { renderEpiVectorTable } from '../content/basic-medical/epidemiology/components/EpiVectorTable';
import type { EpiVectorTableProps } from '../content/basic-medical/epidemiology/components/EpiVectorTable';
import { renderPhysioAlert } from '../content/basic-medical/physiology/components/PhysioAlert';
import { renderPhysioQuickNav } from '../content/basic-medical/physiology/components/PhysioQuickNav';
import { renderPhysioFeedbackLoop } from '../content/basic-medical/physiology/components/PhysioFeedbackLoop';
import { renderBiochemAlert } from '../content/basic-medical/biochemistry/components/BiochemAlert';
import { renderBiochemQuickNav } from '../content/basic-medical/biochemistry/components/BiochemQuickNav';
import { renderPathoAlert } from '../content/basic-medical/pathophysiology-cases/components/PathoAlert';
import { renderPathoQuickNav } from '../content/basic-medical/pathophysiology-cases/components/PathoQuickNav';
import { renderAntibioticQuickNav } from '../content/basic-medical/antibiotics/components/AntibioticQuickNav';
import { renderAWaRePill } from '../content/basic-medical/antibiotics/components/AWaRePill';
import { renderApproachQuickNav } from '../content/basic-medical/approach/components/ApproachQuickNav';
import { renderUrgencyPill } from '../content/basic-medical/approach/components/UrgencyPill';
import { renderFlowchartViewer } from '../components/flowchart/renderFlowchartViewer';
import type { EpidemiologyMdxFrontmatter } from '../content/basic-medical/types/epidemiology.types';
import type { PhysioMdxFrontmatter } from '../content/basic-medical/types/physiology.types';
import type { BiochemistryMdxFrontmatter } from '../content/basic-medical/types/biochemistry.types';
import type { CcbsMdxFrontmatter } from '../content/basic-medical/types/ccbs.types';
import type { ApproachMdxFrontmatter } from '../content/basic-medical/approach/types/approach.types';

export interface ParsedMdxResult {
  frontmatter: Partial<EpidemiologyMdxFrontmatter | PhysioMdxFrontmatter | BiochemistryMdxFrontmatter | CcbsMdxFrontmatter | ApproachMdxFrontmatter> & Record<string, any>;
  title: string;
  description: string;
  html: string;
  toc: Array<{ id: string; text: string; level: number }>;
}

export class CliniMdxEngine {
  /**
   * Parse nội dung MDX thô sang đối tượng ParsedMdxResult
   */
  public parse(rawMdx: string): ParsedMdxResult {
    if (!rawMdx) {
      return {
        frontmatter: {},
        title: '',
        description: '',
        html: '',
        toc: []
      };
    }

    // 1. Trích xuất Frontmatter (YAML blocks --- ... ---)
    const { frontmatter, body } = this.extractFrontmatter(rawMdx);

    // 2. Tiền xử lý xóa bỏ các dòng `import { ... } from ...` và các khối chú thích {/* ... */}, <!-- ... -->
    const cleanBody = body
      .replace(/^import\s+.*?from\s+['"].*?['"];?\s*$/gm, '')
      .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .trim();

    // Map lưu trữ các khối HTML đã render để tránh bị parser Markdown chia dòng làm hỏng
    const stash = new Map<string, string>();
    let blockCounter = 0;

    const stashBlock = (htmlContent: string): string => {
      const placeholder = `__CLINI_MDX_BLOCK_${blockCounter++}__`;
      stash.set(placeholder, htmlContent.trim());
      return `\n\n${placeholder}\n\n`;
    };

    const stashInline = (htmlContent: string): string => {
      const placeholder = `__CLINI_MDX_INLINE_${blockCounter++}__`;
      // Khử toàn bộ newlines và khoảng trắng dư thừa để bảo toàn cú pháp ô bảng Markdown (Table Cell)
      const cleanInline = htmlContent.trim().replace(/\r?\n\s*/g, ' ');
      stash.set(placeholder, cleanInline);
      return placeholder;
    };

    // 2.5. Bảo vệ các khối <script> và <style> khỏi bị markdown parser và formatInline phá hoại cú pháp
    let preprocessedBody = cleanBody.replace(/<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/gi, (_full, scriptContent) => {
      let code = scriptContent.trim();
      if (code.startsWith('{String.raw`') && code.endsWith('`}')) {
        code = code.slice('{String.raw`'.length, -2);
      } else if (code.startsWith('{`') && code.endsWith('`}')) {
        code = code.slice(2, -2);
      }
      return stashBlock(`<script type="text/javascript">${code}</script>`);
    });

    preprocessedBody = preprocessedBody.replace(/<style(?:\s+[^>]*)?>([\s\S]*?)<\/style>/gi, (_full, styleContent) => {
      return stashBlock(`<style>${styleContent}</style>`);
    });

    // 2.6. Bảo vệ các khối <svg>...</svg> khỏi bị markdown parser và formatInline phá hoại
    preprocessedBody = preprocessedBody.replace(/<svg\b[\s\S]*?<\/svg>/gi, (svgMatch) => {
      return stashBlock(svgMatch);
    });

    // 3. Chuyển đổi Custom MDX Components với Frontmatter Context và lưu vào stash
    let transformedBody = this.transformCustomComponents(preprocessedBody, frontmatter, stashBlock, stashInline);

    // 4. Chuyển đổi Markdown cú pháp chuẩn
    const { html, toc } = this.renderMarkdown(transformedBody);

    // 5. Hoàn nguyên các block HTML từ stash
    let finalHtml = html;
    stash.forEach((renderedHtml, placeholder) => {
      // Thay thế placeholder kể cả khi bị bao bọc trong <p>
      const pWrappedRegex = new RegExp(`<p[^>]*>\\s*${placeholder}\\s*<\\/p>`, 'g');
      finalHtml = finalHtml.replace(pWrappedRegex, renderedHtml);
      finalHtml = finalHtml.replaceAll(placeholder, renderedHtml);
    });

    const title = frontmatter.title || 'Bài giảng Y khoa';
    const description = frontmatter.description || '';

    return {
      frontmatter,
      title,
      description,
      html: finalHtml,
      toc
    };
  }

  /**
   * Tách Frontmatter và Body với hỗ trợ mảng lồng nhau & key-values
   */
  private extractFrontmatter(raw: string): { frontmatter: Record<string, any>; body: string } {
    const trimmed = raw.trim();
    if (!trimmed.startsWith('---')) {
      return { frontmatter: {}, body: raw };
    }

    const parts = trimmed.split('---');
    if (parts.length < 3) {
      return { frontmatter: {}, body: raw };
    }

    const yamlBlock = parts[1];
    const body = parts.slice(2).join('---');

    const frontmatter: Record<string, any> = {};
    const lines = yamlBlock.split(/\r?\n/);
    
    let currentKey = '';
    let currentMode: 'simple' | 'list_strings' | 'list_objects' | 'nested_object' = 'simple';
    let currentList: any[] = [];
    let currentObj: Record<string, any> | null = null;
    let currentNestedKey = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!line.trim() || line.trim().startsWith('#')) continue;

      const indent = line.search(/\S/);

      // Check item in list with "- "
      const dashMatch = line.match(/^(\s*)-\s+(.*)$/);
      if (dashMatch) {
        const itemContent = dashMatch[2].trim();

        // Check if this is an object start "- key: val"
        const objKvMatch = itemContent.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
        if (objKvMatch) {
          currentMode = 'list_objects';
          currentObj = {};
          let val = objKvMatch[2].trim().replace(/^["']|["']$/g, '');
          if (val === 'true') (currentObj as any)[objKvMatch[1]] = true;
          else if (val === 'false') (currentObj as any)[objKvMatch[1]] = false;
          else if (!isNaN(Number(val)) && val !== '') (currentObj as any)[objKvMatch[1]] = Number(val);
          else (currentObj as any)[objKvMatch[1]] = val;

          if (!Array.isArray(frontmatter[currentKey])) {
            frontmatter[currentKey] = [];
          }
          frontmatter[currentKey].push(currentObj);
        } else {
          // Simple string item
          currentMode = 'list_strings';
          const cleanVal = itemContent.replace(/^["']|["']$/g, '');
          if (!Array.isArray(frontmatter[currentKey])) {
            frontmatter[currentKey] = [];
          }
          frontmatter[currentKey].push(cleanVal);
        }
        continue;
      }

      // Check sub-property of object in list (e.g. "  title: ...")
      if (indent > 2 && currentMode === 'list_objects' && currentObj) {
        const subKvMatch = line.trim().match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
        if (subKvMatch) {
          const subKey = subKvMatch[1];
          let subVal = subKvMatch[2].trim().replace(/^["']|["']$/g, '');
          if (subVal === 'true') (currentObj as any)[subKey] = true;
          else if (subVal === 'false') (currentObj as any)[subKey] = false;
          else if (!isNaN(Number(subVal)) && subVal !== '') (currentObj as any)[subKey] = Number(subVal);
          else (currentObj as any)[subKey] = subVal;
          continue;
        }
      }

      // Check sub-property of a nested object map (e.g. metrics: \n  r0: "1.33")
      if (indent > 0 && currentMode === 'nested_object' && frontmatter[currentKey] && typeof frontmatter[currentKey] === 'object' && !Array.isArray(frontmatter[currentKey])) {
        const nestedKvMatch = line.trim().match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
        if (nestedKvMatch) {
          const nKey = nestedKvMatch[1];
          let nVal = nestedKvMatch[2].trim().replace(/^["']|["']$/g, '');
          frontmatter[currentKey][nKey] = nVal;
          continue;
        }
      }

      // Top-level key-value
      const kvMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
      if (kvMatch) {
        const key = kvMatch[1];
        let val = kvMatch[2].trim();

        if (val === '') {
          // Starting list or nested object
          currentKey = key;
          currentMode = (key === 'metrics' || key === 'author' || key === 'metadata') ? 'nested_object' : 'list_strings';
          frontmatter[key] = currentMode === 'nested_object' ? {} : [];
          currentObj = null;
        } else {
          val = val.replace(/^["']|["']$/g, '');
          currentKey = key;
          currentMode = 'simple';
          currentObj = null;
          if (val === 'true') frontmatter[key] = true;
          else if (val === 'false') frontmatter[key] = false;
          else if (!isNaN(Number(val)) && val !== '') frontmatter[key] = Number(val);
          else frontmatter[key] = val;
        }
      }
    }

    return { frontmatter, body };
  }

  /**
   * Xử lý và chuyển đổi các Custom MDX tags với Frontmatter Context
   */
  private transformCustomComponents(
    content: string,
    frontmatter: Record<string, any> = {},
    stashBlock: (html: string) => string,
    stashInline: (html: string) => string
  ): string {
    let result = content;

    const sections = frontmatter.sections || frontmatter.pillars || [];

    // 0. <FlowchartViewer ... /> (Lưu đồ lâm sàng tương tác Clinical Flow 2.0)
    result = this.transformFlowchartViewers(result, stashBlock);

    // 1. <EpiPillarsNav />
    result = result.replace(/<EpiPillarsNav\s*\/?>/gi, () => {
      const items = Array.isArray(sections) && sections.length > 0 ? sections : undefined;
      return stashBlock(renderEpiPillarsNav(items ? { pillars: items } : undefined));
    });

    // 2. <EpiAlert type="..." title="...">...</EpiAlert>
    result = result.replace(/<EpiAlert\s+type=["']([^"']+)["']\s+title=["']([^"']+)["'](?:\s+badge=["']([^"']+)["'])?>([\s\S]*?)<\/EpiAlert>/gi, 
      (_match, type, title, badge, children) => {
        return stashBlock(renderEpiAlert({
          type: type as any,
          title,
          badge,
          children: this.formatInline(children.trim())
        }));
      }
    );

    // 3. <EpiTriangle ... />
    result = result.replace(/<EpiTriangle([\s\S]*?)\/>/gi, (_match, attrs) => {
      try {
        const parseNode = (name: string): EpiTriangleNode => {
          const match = attrs.match(new RegExp(`${name}\\s*=\\s*\\{([\\s\\S]*?)\\}\\s*(?=[a-zA-Z0-9_-]+\\s*=\\s*\\{|[a-zA-Z0-9_-]+\\s*=\\s*["']|\\/?>|$)`, 'i'));
          if (match) {
            const rawObj = match[1].trim();
            try {
              return new Function('return (' + rawObj + ')')();
            } catch {
              const titleMatch = rawObj.match(/title\s*:\s*["'`]([^"'`]+)["'`]/i);
              const subtitleMatch = rawObj.match(/subtitle\s*:\s*["'`]([^"'`]+)["'`]/i);
              const colorMatch = rawObj.match(/color\s*:\s*["'`]([^"'`]+)["'`]/i);
              const itemsMatch = rawObj.match(/items\s*:\s*\[([\s\S]*?)\]/i);
              let items: string[] = [];
              if (itemsMatch) {
                const itemStrings = itemsMatch[1].match(/["'`]([^"'`]+)["'`]/g);
                if (itemStrings) {
                  items = itemStrings.map((s: string) => s.replace(/^["'`]|["'`]$/g, ''));
                }
              }
              return {
                title: titleMatch ? titleMatch[1] : name,
                subtitle: subtitleMatch ? subtitleMatch[1] : '',
                items,
                color: colorMatch ? colorMatch[1] : undefined
              };
            }
          }
          return { title: name, items: [] };
        };

        const vectorOrBridgeMatch = attrs.match(/vectorOrBridge\s*=\s*["'`]([^"'`]+)["'`]/i);
        const centerTitleMatch = attrs.match(/centerTitle\s*=\s*["'`]([^"'`]+)["'`]/i);

        const agent = parseNode('agent');
        const host = parseNode('host');
        const environment = parseNode('environment');

        const props: EpiTriangleProps = {
          agent: agent.title ? agent : {
            title: 'Tác nhân gây bệnh',
            items: ['Đặc tính sinh học', 'Độc lực và biến chủng'],
            color: '#ef4444'
          },
          host: host.title ? host : {
            title: 'Vật chủ & Quần thể cảm nhiễm',
            items: ['Đặc điểm miễn dịch', 'Nhóm nguy cơ cao'],
            color: '#3b82f6'
          },
          environment: environment.title ? environment : {
            title: 'Môi trường & Sinh cảnh',
            items: ['Yếu tố tự nhiên', 'Yếu tố kinh tế - xã hội'],
            color: '#10b981'
          },
          vectorOrBridge: vectorOrBridgeMatch ? vectorOrBridgeMatch[1] : 'VÉC-TƠ TRUNG GIAN',
          centerTitle: centerTitleMatch ? centerTitleMatch[1] : 'TIÊU ĐIỂM DỊCH'
        };

        return stashBlock(renderEpiTriangle(props));
      } catch (e) {
        console.error('Error rendering EpiTriangle:', e);
        return '';
      }
    });

    // 3.5. <EpiTransmissionCycle ... />
    result = result.replace(/<EpiTransmissionCycle([\s\S]*?)\/>/gi, (_match, attrs) => {
      try {
        const titleMatch = attrs.match(/title\s*=\s*["'`]([^"'`]+)["'`]/i);
        const subtitleMatch = attrs.match(/subtitle\s*=\s*["'`]([^"'`]+)["'`]/i);
        const vectorNameMatch = attrs.match(/vectorName\s*=\s*["'`]([^"'`]+)["'`]/i);
        const eipDurationMatch = attrs.match(/eipDuration\s*=\s*["'`]([^"'`]+)["'`]/i);
        const iipDurationMatch = attrs.match(/iipDuration\s*=\s*["'`]([^"'`]+)["'`]/i);

        const props: EpiTransmissionCycleProps = {
          title: titleMatch ? titleMatch[1] : undefined,
          subtitle: subtitleMatch ? subtitleMatch[1] : undefined,
          vectorName: vectorNameMatch ? vectorNameMatch[1] : undefined,
          eipDuration: eipDurationMatch ? eipDurationMatch[1] : undefined,
          iipDuration: iipDurationMatch ? iipDurationMatch[1] : undefined,
        };

        return stashBlock(renderEpiTransmissionCycle(props));
      } catch (e) {
        console.error('Error rendering EpiTransmissionCycle:', e);
        return '';
      }
    });

    // 4. <EpiVectorTable ... />
    result = result.replace(/<EpiVectorTable([\s\S]*?)\/>/gi, (_match, attrs) => {
      try {
        const titleMatch = attrs.match(/title\s*=\s*["'`]([^"'`]+)["'`]/i);
        const primaryNameMatch = attrs.match(/primaryName\s*=\s*["'`]([^"'`]+)["'`]/i);
        const secondaryNameMatch = attrs.match(/secondaryName\s*=\s*["'`]([^"'`]+)["'`]/i);

        let rows: any[] = [];
        const rowsMatch = attrs.match(/rows\s*=\s*\{(\[[\s\S]*?\])\}/i);
        if (rowsMatch) {
          try {
            rows = new Function('return (' + rowsMatch[1] + ')')();
          } catch {
            const rowObjs = rowsMatch[1].match(/\{[\s\S]*?\}/g);
            if (rowObjs) {
              rows = rowObjs.map((r: string) => {
                const charM = r.match(/characteristic\s*:\s*["'`]([^"'`]+)["'`]/i);
                const primM = r.match(/primaryVector\s*:\s*["'`]([^"'`]+)["'`]/i);
                const secM = r.match(/secondaryVector\s*:\s*["'`]([^"'`]+)["'`]/i);
                const sigM = r.match(/significance\s*:\s*["'`]([^"'`]+)["'`]/i);
                return {
                  characteristic: charM ? charM[1] : '',
                  primaryVector: primM ? primM[1] : '',
                  secondaryVector: secM ? secM[1] : undefined,
                  significance: sigM ? sigM[1] : undefined
                };
              });
            }
          }
        }

        const props: EpiVectorTableProps = {
          title: titleMatch ? titleMatch[1] : 'Đặc tính So sánh',
          primaryName: primaryNameMatch ? primaryNameMatch[1] : 'Véc-tơ chính',
          secondaryName: secondaryNameMatch ? secondaryNameMatch[1] : undefined,
          rows: rows.length > 0 ? rows : [
            {
              characteristic: 'Tập tính cư trú',
              primaryVector: 'Ưa trong nhà, đậu góc tối, rèm cửa, quần áo treo',
              secondaryVector: 'Ưa ngoài trời, bụi rậm, vườn cây, hốc cây',
              significance: 'Tiếp xúc gần người liên tục, hiệu suất lây truyền cao.'
            }
          ]
        };
        return stashBlock(renderEpiVectorTable(props));
      } catch (e) {
        console.error('Error rendering EpiVectorTable:', e);
        return '';
      }
    });

    // 5. <PhysioQuickNav />
    result = result.replace(/<PhysioQuickNav\s*\/?>/gi, () => {
      const items = Array.isArray(sections) && sections.length > 0 ? sections : undefined;
      return stashBlock(renderPhysioQuickNav(items ? { items } : undefined));
    });

    // 6. <PhysioAlert type="..." title="...">...</PhysioAlert>
    result = result.replace(/<PhysioAlert\s+type=["']([^"']+)["']\s+title=["']([^"']+)["'](?:\s+badge=["']([^"']+)["'])?>([\s\S]*?)<\/PhysioAlert>/gi,
      (_match, type, title, badge, children) => {
        return stashBlock(renderPhysioAlert({
          type: type as any,
          title,
          badge,
          children: this.formatInline(children.trim())
        }));
      }
    );

    // 7. <PhysioFeedbackLoop ... />
    result = result.replace(/<PhysioFeedbackLoop\s+type=["']([^"']+)["']\s+title=["']([^"']+)["']\s+stimulus=["']([^"']+)["']\s+receptor=["']([^"']+)["']\s+controlCenter=["']([^"']+)["']\s+effector=["']([^"']+)["']\s+response=["']([^"']+)["']\s*\/?>/gi,
      (_match, type, title, stimulus, receptor, controlCenter, effector, response) => {
        return stashBlock(renderPhysioFeedbackLoop({
          type: type as any,
          title,
          stimulus,
          receptor,
          controlCenter,
          effector,
          response
        }));
      }
    );

    // 8. <BiochemQuickNav />
    result = result.replace(/<BiochemQuickNav\s*\/?>/gi, () => {
      const items = Array.isArray(sections) && sections.length > 0 ? sections : undefined;
      return stashBlock(renderBiochemQuickNav(items ? { items } : undefined));
    });

    // 9. <BiochemAlert type="..." title="...">...</BiochemAlert>
    result = result.replace(/<BiochemAlert\s+type=["']([^"']+)["'](?:\s+title=["']([^"']+)["'])?>([\s\S]*?)<\/BiochemAlert>/gi,
      (_match, type, title, children) => {
        return stashBlock(renderBiochemAlert({
          type: type as any,
          title,
          children: this.formatInline(children.trim())
        }));
      }
    );

    // 10. <PathoQuickNav />
    result = result.replace(/<PathoQuickNav\s*\/?>/gi, () => {
      const items = Array.isArray(sections) && sections.length > 0 ? sections : undefined;
      return stashBlock(renderPathoQuickNav(items ? { items } : undefined));
    });

    // 11. <PathoAlert type="..." title="...">...</PathoAlert>
    result = result.replace(/<PathoAlert\s+type=["']([^"']+)["'](?:\s+title=["']([^"']+)["'])?>([\s\S]*?)<\/PathoAlert>/gi,
      (_match, type, title, children) => {
        return stashBlock(renderPathoAlert({
          type: type as any,
          title,
          children: this.formatInline(children.trim())
        }));
      }
    );

    // 12. <AntibioticQuickNav />
    result = result.replace(/<AntibioticQuickNav\s*\/?>/gi, () => {
      const items = Array.isArray(sections) && sections.length > 0 ? sections : undefined;
      return stashBlock(renderAntibioticQuickNav(items ? { items } : undefined));
    });

    // 13. <AWaRePill tier="..." /> (Inline Badge Component — bảo toàn cấu trúc bảng Markdown)
    result = result.replace(/<AWaRePill(?:\s+tier=["']([^"']+)["'])?\s*(?:\/>|><\/AWaRePill>)/gi, (_match, tier) => {
      return stashInline(renderAWaRePill((tier || 'access') as any));
    });

    // 14. <ApproachQuickNav />
    result = result.replace(/<ApproachQuickNav\s*\/?>/gi, () => {
      const items = Array.isArray(sections) && sections.length > 0 ? sections : undefined;
      return stashBlock(renderApproachQuickNav(items ? { items } : undefined));
    });

    // 15. <UrgencyPill level="..." label="..." /> (Inline Badge Component — an toàn trong bảng Markdown)
    result = result.replace(/<UrgencyPill(?:\s+level=["']([^"']+)["'])?(?:\s+label=["']([^"']+)["'])?\s*(?:\/>|><\/UrgencyPill>)/gi, (_match, level, label) => {
      return stashInline(renderUrgencyPill((level || 'urgent') as any, label));
    });

    return result;
  }

  /**
   * Xử lý và chuyển đổi các thẻ <FlowchartViewer ... /> sang HTML & SVG tương tác hoàn chỉnh
   */
  private transformFlowchartViewers(content: string, stashBlock: (html: string) => string): string {
    let result = '';
    let pos = 0;
    const tagStart = '<FlowchartViewer';

    while (pos < content.length) {
      const startIdx = content.indexOf(tagStart, pos);
      if (startIdx === -1) {
        result += content.substring(pos);
        break;
      }

      result += content.substring(pos, startIdx);

      // Quét cân bằng dấu ngoặc kép / nháy ngược đến khi gặp '/>' đóng thẻ
      let cursor = startIdx + tagStart.length;
      let inBacktick = false;
      let inDoubleQuote = false;
      let inSingleQuote = false;
      let endIdx = -1;

      while (cursor < content.length - 1) {
        const ch = content[cursor];
        const nextCh = content[cursor + 1];

        if (ch === '`' && !inDoubleQuote && !inSingleQuote) {
          inBacktick = !inBacktick;
        } else if (ch === '"' && !inBacktick && !inSingleQuote) {
          inDoubleQuote = !inDoubleQuote;
        } else if (ch === "'" && !inBacktick && !inDoubleQuote) {
          inSingleQuote = !inSingleQuote;
        } else if (!inBacktick && !inDoubleQuote && !inSingleQuote && ch === '/' && nextCh === '>') {
          endIdx = cursor + 2;
          break;
        }
        cursor++;
      }

      if (endIdx !== -1) {
        const tagContent = content.substring(startIdx, endIdx);

        // Trích xuất code
        let code = '';
        const codeBacktickMatch = tagContent.match(/code\s*=\s*\{`([\s\S]*?)`\}/);
        if (codeBacktickMatch) {
          code = codeBacktickMatch[1];
        } else {
          const codeQuoteMatch = tagContent.match(/code\s*=\s*["']([\s\S]*?)["']/);
          if (codeQuoteMatch) code = codeQuoteMatch[1];
        }

        // Trích xuất title
        let title = '';
        const titleMatch = tagContent.match(/title\s*=\s*["']([^"']+)["']/i);
        if (titleMatch) title = titleMatch[1];

        // Trích xuất height
        let height = 580;
        const heightMatch = tagContent.match(/height\s*=\s*\{?(\d+)\}?/i);
        if (heightMatch) height = parseInt(heightMatch[1], 10);

        // Trích xuất id
        let id = '';
        const idMatch = tagContent.match(/id\s*=\s*["']([^"']+)["']/i);
        if (idMatch) id = idMatch[1];

        const renderedHtml = renderFlowchartViewer({
          id: id || undefined,
          title: title || undefined,
          code,
          height
        });

        result += stashBlock(renderedHtml);
        pos = endIdx;
      } else {
        result += content.substring(startIdx, startIdx + tagStart.length);
        pos = startIdx + tagStart.length;
      }
    }

    return result;
  }

  /**
   * Markdown parser với hỗ trợ Headings {#custom-id}, Tables, Fenced Code Blocks & Clinical Diagrams
   */
  private renderMarkdown(md: string): { html: string; toc: Array<{ id: string; text: string; level: number }> } {
    const toc: Array<{ id: string; text: string; level: number }> = [];
    const lines = md.split(/\r?\n/);
    const htmlLines: string[] = [];
    let inTable = false;
    let tableRows: string[] = [];
    let inCodeBlock = false;
    let codeBlockLang = '';
    let codeBlockLines: string[] = [];
    let inMathBlock = false;
    let mathBlockLines: string[] = [];
    let inSection = false;
    let htmlBlockStack: string[] = [];

    const flushTable = () => {
      if (inTable && tableRows.length > 0) {
        // Phân tích căn lề (left, center, right) từ hàng separator thứ 2 (:---:, ---:, :---)
        let alignments: string[] = [];
        if (tableRows.length > 1 && tableRows[1].includes('---')) {
          const sepCells = tableRows[1].trim().split('|').filter((_, cIdx, arr) => cIdx > 0 && cIdx < arr.length - 1);
          alignments = sepCells.map(c => {
            const s = c.trim();
            if (s.startsWith(':') && s.endsWith(':')) return 'center';
            if (s.endsWith(':')) return 'right';
            return 'left';
          });
        }

        let tableHtml = '<div class="table-responsive" style="margin: 1.5rem 0; overflow-x: auto;"><table class="table-modern" style="width: 100%; border-collapse: collapse; margin: 1rem 0;">';
        let inTbody = false;

        for (let idx = 0; idx < tableRows.length; idx++) {
          const row = tableRows[idx].trim();
          if (idx === 1 && row.includes('---')) continue; // Separator row
          
          const cells = row.split('|').filter((_, cIdx, arr) => cIdx > 0 && cIdx < arr.length - 1);
          const isHeader = idx === 0;

          if (isHeader) {
            tableHtml += '<thead><tr>';
          } else if (!inTbody) {
            tableHtml += '<tbody>';
            inTbody = true;
          }

          if (!isHeader) {
            tableHtml += '<tr>';
          }

          for (let cIdx = 0; cIdx < cells.length; cIdx++) {
            const cell = cells[cIdx];
            const align = alignments[cIdx] || 'left';
            const tag = isHeader ? 'th' : 'td';
            const baseStyle = isHeader
              ? `padding: 0.85rem 1.15rem; background: var(--color-surface-2, #f8fafc); font-weight: 800; color: var(--color-text, #0f172a); border-bottom: 2px solid var(--color-border, #cbd5e1); text-align: ${align};`
              : `padding: 0.85rem 1.15rem; border-top: 1px solid var(--color-border, #e2e8f0); color: var(--color-text, #334155); text-align: ${align}; vertical-align: middle;`;
            
            tableHtml += `<${tag} style="${baseStyle}">${this.formatInline(cell.trim())}</${tag}>`;
          }

          tableHtml += '</tr>';
          if (isHeader) {
            tableHtml += '</thead>';
          }
        }

        if (inTbody) {
          tableHtml += '</tbody>';
        }
        tableHtml += '</table></div>';
        htmlLines.push(tableHtml);
        tableRows = [];
        inTable = false;
      }
    };

    const flushCodeBlock = () => {
      if (inCodeBlock) {
        const rawContent = codeBlockLines.join('\n');
        const rendered = this.renderDiagramOrCodeBlock(rawContent, codeBlockLang);
        htmlLines.push(rendered);
        codeBlockLines = [];
        codeBlockLang = '';
        inCodeBlock = false;
      }
    };

    const flushMathBlock = () => {
      if (inMathBlock) {
        const rawMath = mathBlockLines.join('\n').trim();
        htmlLines.push(`<div class="mdx-math-block" style="overflow-x: auto; text-align: center; padding: 1rem 1.25rem; margin: 1.25rem 0; background: var(--color-surface-2, #f8fafc); border: 1px solid var(--color-border, #cbd5e1); border-radius: 12px; font-size: 1.15rem; color: var(--color-text, #0f172a);">${this.formatMathContent(rawMath)}</div>`);
        mathBlockLines = [];
        inMathBlock = false;
      }
    };

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];
      const trimmed = line.trim();

      // Block placeholder token __CLINI_MDX_BLOCK_X__
      if (trimmed.startsWith('__CLINI_MDX_BLOCK_') && trimmed.endsWith('__')) {
        if (inTable) flushTable();
        if (inCodeBlock) flushCodeBlock();
        if (inMathBlock) flushMathBlock();
        htmlLines.push(trimmed);
        continue;
      }

      // Handle Multiline Math Block $$ ... $$
      if (trimmed.startsWith('$$')) {
        if (inMathBlock) {
          flushMathBlock();
        } else {
          if (inTable) flushTable();
          if (inCodeBlock) flushCodeBlock();
          
          const restOfLine = trimmed.slice(2).trim();
          if (restOfLine.endsWith('$$') && restOfLine.length > 2) {
            // Single-line $$ formula $$
            const formula = restOfLine.slice(0, -2).trim();
            htmlLines.push(`<div class="mdx-math-block" style="overflow-x: auto; text-align: center; padding: 1rem 1.25rem; margin: 1.25rem 0; background: var(--color-surface-2, #f8fafc); border: 1px solid var(--color-border, #cbd5e1); border-radius: 12px; font-size: 1.15rem; color: var(--color-text, #0f172a);">${this.formatMathContent(formula)}</div>`);
          } else {
            inMathBlock = true;
            if (restOfLine) mathBlockLines.push(restOfLine);
          }
        }
        continue;
      }

      if (inMathBlock) {
        if (trimmed.endsWith('$$')) {
          const content = trimmed.slice(0, -2).trim();
          if (content) mathBlockLines.push(content);
          flushMathBlock();
        } else {
          mathBlockLines.push(line);
        }
        continue;
      }

      // Handle Fenced Code Block / Diagrams ```
      if (trimmed.startsWith('```')) {
        if (inCodeBlock) {
          flushCodeBlock();
        } else {
          if (inTable) flushTable();
          inCodeBlock = true;
          codeBlockLang = trimmed.slice(3).trim();
        }
        continue;
      }

      if (inCodeBlock) {
        codeBlockLines.push(line);
        continue;
      }

      // Track HTML block containers (div, section, nav, table, svg, style, script, details, etc.)
      const openingTags = trimmed.match(/<([a-zA-Z0-9_-]+)(?:\s+[^>]*)?(?<!\/)>/g);
      const closingTags = trimmed.match(/<\/([a-zA-Z0-9_-]+)>/g);

      // Check if this line is in an HTML block or starts one
      const wasInHtmlBlock = htmlBlockStack.length > 0;
      const isHtmlLine = trimmed.startsWith('<') || wasInHtmlBlock;

      // Update stack
      if (openingTags) {
        for (const tag of openingTags) {
          const tagNameMatch = tag.match(/<([a-zA-Z0-9_-]+)/);
          if (tagNameMatch) {
            const tName = tagNameMatch[1].toLowerCase();
            if (!['br', 'hr', 'img', 'input', 'meta', 'link'].includes(tName) && !tag.endsWith('/>')) {
              htmlBlockStack.push(tName);
            }
          }
        }
      }
      if (closingTags) {
        for (const tag of closingTags) {
          const tagNameMatch = tag.match(/<\/([a-zA-Z0-9_-]+)>/);
          if (tagNameMatch) {
            const tName = tagNameMatch[1].toLowerCase();
            const lastIdx = htmlBlockStack.lastIndexOf(tName);
            if (lastIdx !== -1) {
              htmlBlockStack.splice(lastIdx, 1);
            }
          }
        }
      }

      if (isHtmlLine) {
        if (inTable) flushTable();
        // Format inline markdown (bold, italic, code, math) inside and outside raw HTML lines
        if (trimmed) {
          htmlLines.push(this.formatInline(line));
        }
        continue;
      }

      // Table line
      if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
        inTable = true;
        tableRows.push(line);
        continue;
      } else if (inTable) {
        flushTable();
      }

      // Headings with custom ID {#sec-X} or legacy <span id="sec-X"></span>
      const headingMatch = line.match(/^(#{1,6})\s+(.*?)(?:\s+\{#([a-zA-Z0-9_-]+)\})?$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        let text = headingMatch[2].trim();
        let customId = headingMatch[3] || '';
        if (!customId) {
          const spanIdMatch = text.match(/<span\s+id=["']([a-zA-Z0-9_-]+)["']\s*>\s*<\/span>/i);
          if (spanIdMatch) {
            customId = spanIdMatch[1];
            text = text.replace(spanIdMatch[0], '').trim();
          }
        }
        if (!customId) {
          customId = `heading-${toc.length + 1}`;
        }

        toc.push({ id: customId, text, level });

        if (level === 1) {
          if (inSection) {
            htmlLines.push('</section>');
            inSection = false;
          }
          htmlLines.push(`<h1 id="${customId}" class="article-main-title" style="scroll-margin-top: 80px;">${this.formatInline(text)}</h1>`);
        } else if (level === 2) {
          if (inSection) {
            htmlLines.push('</section>');
          }
          inSection = true;
          htmlLines.push(`<section class="article-section" id="${customId}" style="scroll-margin-top: 80px; margin-bottom: 2.5rem;"><h2 class="section-title" style="display: flex; align-items: center; gap: 0.6rem; color: var(--color-primary, #0284c7); font-size: 1.38rem; font-weight: 800; border-bottom: 1.5px solid var(--color-border, #cbd5e1); padding-bottom: 0.65rem; margin-bottom: 1.25rem;"><i class="fa-solid fa-bookmark" style="font-size: 1.1rem; opacity: 0.85;"></i><span>${this.formatInline(text)}</span></h2>`);
        } else if (level === 3) {
          htmlLines.push(`<h3 id="${customId}" class="subsection-title" style="scroll-margin-top: 80px; font-size: 1.15rem; font-weight: 700; color: var(--color-text, #0f172a); margin: 1.5rem 0 0.75rem 0;">${this.formatInline(text)}</h3>`);
        } else if (level === 4) {
          htmlLines.push(`<h4 id="${customId}" class="minor-heading" style="scroll-margin-top: 80px; font-size: 1rem; font-weight: 700; color: var(--color-text-muted, #475569); margin: 1.25rem 0 0.5rem 0;">${this.formatInline(text)}</h4>`);
        }
        continue;
      }

      // Horizontal Rule
      if (trimmed === '---' || trimmed === '***') {
        htmlLines.push('<hr style="border: none; border-top: 1px solid var(--color-border, #e2e8f0); margin: 2rem 0;" />');
        continue;
      }

      // Blockquotes (hỗ trợ cả bullet list dạng > * ... hoặc > - ... bên trong blockquote)
      if (trimmed.startsWith('>')) {
        let quoteText = line.replace(/^>\s*/, '');
        if (/^[-*]\s+/.test(quoteText)) {
          quoteText = '• ' + quoteText.replace(/^[-*]\s+/, '');
        }
        htmlLines.push(`<blockquote style="border-left: 4px solid var(--color-primary, #0284c7); padding: 0.8rem 1.2rem; background: var(--color-surface-2, rgba(2, 132, 199, 0.05)); margin: 1.25rem 0; border-radius: 0 10px 10px 0; color: var(--color-text, #334155); font-style: italic;">${this.formatInline(quoteText)}</blockquote>`);
        continue;
      }

      // Bullet lists
      if (trimmed.match(/^[-*]\s+/)) {
        const listText = trimmed.replace(/^[-*]\s+/, '');
        htmlLines.push(`<div style="margin: 0.4rem 0 0.4rem 1.25rem; font-size: 0.95rem; line-height: 1.65; color: var(--color-text, #1e293b);">• ${this.formatInline(listText)}</div>`);
        continue;
      }

      // Numbered lists
      if (trimmed.match(/^\d+\.\s+/)) {
        const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
        if (numMatch) {
          htmlLines.push(`<div style="margin: 0.4rem 0 0.4rem 1.25rem; font-size: 0.95rem; line-height: 1.65; color: var(--color-text, #1e293b);"><strong style="color: var(--color-primary, #0284c7);">${numMatch[1]}.</strong> ${this.formatInline(numMatch[2])}</div>`);
        }
        continue;
      }

      // Regular Paragraphs
      if (trimmed) {
        htmlLines.push(`<p style="font-size: 0.96rem; line-height: 1.75; color: var(--color-text, #1e293b); margin-bottom: 1rem;">${this.formatInline(line)}</p>`);
      }
    }

    if (inTable) flushTable();
    if (inCodeBlock) flushCodeBlock();
    if (inMathBlock) flushMathBlock();
    if (inSection) {
      htmlLines.push('</section>');
      inSection = false;
    }

    return {
      html: htmlLines.join('\n'),
      toc
    };
  }

  /**
   * Render Block Sơ đồ / Biểu đồ hoặc Khối Code
   */
  private renderDiagramOrCodeBlock(raw: string, lang: string): string {
    const isDiagram = lang === 'diagram' || lang === 'scheme' || lang === 'flowchart' || lang === 'ascii' ||
      raw.includes('├──') || raw.includes('└──') || raw.includes('──►') || raw.includes('│') ||
      raw.includes('┌') || raw.includes('└') || raw.includes('╔') || raw.includes('╚') ||
      raw.includes('▼') || raw.includes('▲') || (raw.includes('[') && raw.includes(']') && (raw.includes('|') || raw.includes('->') || raw.includes('►')));

    if (isDiagram) {
      let diagramTitle = 'Sơ đồ cơ chế & Lưu đồ tiếp cận';
      const rootMatch = raw.match(/\[(.*?)\]/);
      if (rootMatch && rootMatch[1] && rootMatch[1].length < 60) {
        diagramTitle = rootMatch[1].trim();
      }

      const highlightedCanvas = this.highlightDiagramSyntax(raw);
      const diagramId = 'diag-' + Math.floor(Math.random() * 100000);

      return `
        <div class="mdx-diagram-card" id="${diagramId}">
          <div class="mdx-diagram-header">
            <div class="mdx-diagram-title-wrap">
              <span class="mdx-diagram-badge"><i class="fa-solid fa-diagram-project"></i> SƠ ĐỒ LÂM SÀNG</span>
              <span>${diagramTitle}</span>
            </div>
            <div class="mdx-diagram-actions">
              <button type="button" class="mdx-diagram-btn" onclick="navigator.clipboard.writeText(decodeURIComponent('${encodeURIComponent(raw)}')); this.innerText='Đã chép!'; setTimeout(()=>this.innerHTML='<i class=\\'fa-regular fa-copy\\'></i> Sao chép', 2000);" title="Sao chép sơ đồ">
                <i class="fa-regular fa-copy"></i> Sao chép
              </button>
            </div>
          </div>
          <pre class="mdx-diagram-canvas"><code>${highlightedCanvas}</code></pre>
        </div>
      `;
    }

    // Standard Code Block
    const safeContent = this.escapeHtml(raw);
    return `
      <div class="mdx-code-block">
        <pre><code class="language-${lang || 'text'}">${safeContent}</code></pre>
      </div>
    `;
  }

  /**
   * Highlight syntax cho sơ đồ cây ASCII & Flowcharts sử dụng CSS classes chuyên biệt
   */
  private highlightDiagramSyntax(raw: string): string {
    let safe = this.escapeHtml(raw);

    // 1. Highlight Clinical Keywords first
    safe = safe
      .replace(/\b(Phản hồi âm tính|Negative Feedback|BÌNH THƯỜNG|Bù trừ tốt|Hồi phục|Hiệu quả|Tế bào T|Lympho B|Tế bào NK|Dung nạp tốt|Access|Đèn xanh|Âm tính vi sinh|Xóa nhãn an toàn|PEN-FAST &lt; 3)\b/gi, '<span class="diag-success">$1</span>')
      .replace(/\b(Phản hồi dương|Vòng Luẩn Quẩn|TỬ VONG|Hoại tử|Nguy kịch|Thiếu máu cấp|Sốc|Đột quỵ|Cấp cứu|Dị ứng thật|Phản vệ|Sốc phản vệ|Đa kháng|MDR|XDR|PDR|MRSA|VRE|CRE|ESBL|Đèn đỏ|Reserve)\b/gi, '<span class="diag-danger">$1</span>')
      .replace(/\b(Cảnh báo|Ngưỡng|Phân cắt|Kích hoạt|Tăng nhịp tim|Co mạch|Enzym|Convertase|Opsonin hóa|Đèn vàng|Watch|Thận trọng|PEN-FAST &gt;= 3|Dị ứng chậm)\b/gi, '<span class="diag-warning">$1</span>');

    // 2. Bracketed Node: [Title] or [Node] (avoid newlines)
    safe = safe.replace(/\[([^\]\n]+)\]/g, '<span class="diag-bracket">[$1]</span>');

    // 3. Parentheses parameters/ions: (Na+), (K+), (250 ms), (Ca2+)
    safe = safe.replace(/\(([^)\n]+)\)/g, '<span class="diag-action">($1)</span>');

    // 4. Progress / Level Bars
    safe = safe.replace(/(█+)/g, '<span class="diag-bar">$1</span>');

    // 5. Tree Branch Lines, Box Drawing Borders, Connectors & Arrows
    safe = safe.replace(/([┌┐└┘├┤┬┴┼═║╔╗╚╝╠╣╦╩╬│─▼▲►◄↑↓←→]|├──►|└──►|├──|└──|──►|─►|◄───|◄──|◄───────┘|──┐|──┘|┌──|└──|─┼\/|─┼|──┬|──┴|──|&gt;|&lt;)/g, '<span class="diag-branch">$1</span>');

    return safe;
  }

  /**
   * Format nội dung công thức toán học KaTeX
   */
  public formatMathContent(math: string): string {
    if (typeof window !== 'undefined' && (window as any).katex && typeof (window as any).katex.renderToString === 'function') {
      try {
        return (window as any).katex.renderToString(math, { throwOnError: false });
      } catch {
        // Fallback to pure regex parser below
      }
    }

    let formatted = math
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // 1. Text & Font Styles (process inner \text/\mathrm/\mathit first so nested \mathbf{...\text{...}} resolves cleanly)
    formatted = formatted.replace(/\\text\{([^{}]+)\}/g, '<span style="font-family: var(--font-body, sans-serif); font-style: normal; font-size: 0.92em; margin: 0 2px;">$1</span>');
    formatted = formatted.replace(/\\mathrm\{([^{}]+)\}/g, '<span style="font-family: var(--font-body, sans-serif);">$1</span>');
    formatted = formatted.replace(/\\mathit\{([^{}]+)\}/g, '<em>$1</em>');
    formatted = formatted.replace(/\\mathbf\{([^{}]+)\}/g, '<strong style="font-weight: 800; color: var(--color-primary, #0284c7);">$1</strong>');

    // 2. Escaped Percent, Degree & Delimiters (must run before \le and ^ so \left(, ^{\circ} and ^\circ resolve cleanly)
    formatted = formatted
      .replace(/\\%/g, '%')
      .replace(/\^\{\\circ\}/g, '°')
      .replace(/\^\\circ\b/g, '°')
      .replace(/\\left\(/g, '(')
      .replace(/\\right\)/g, ')')
      .replace(/\\left\[/g, '[')
      .replace(/\\right\]/g, ']')
      .replace(/\\(?:Big|bigg|big|Bigg)[lr]?\s*([|()\[\]])/g, '$1');

    // 3. Superscripts & Subscripts (must run BEFORE \frac/\sqrt so nested _{...}/^{...} inside \frac resolve cleanly)
    formatted = formatted.replace(/\^{([^{}]+)}/g, '<sup>$1</sup>');
    formatted = formatted.replace(/\^([0-9a-zA-Z+-]+)/g, '<sup>$1</sup>');
    formatted = formatted.replace(/_{([^{}]+)}/g, '<sub>$1</sub>');
    formatted = formatted.replace(/_([0-9a-zA-Z+-]+)/g, '<sub>$1</sub>');

    // 4. Roots \sqrt{A} & Fractions \frac{A}{B} (nested loop after inner braces are resolved)
    while (/\\sqrt\{([^{}]+)\}/.test(formatted)) {
      formatted = formatted.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');
    }
    while (/\\frac\{([^{}]+)\}\{([^{}]+)\}/.test(formatted)) {
      formatted = formatted.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="mdx-math-fraction" style="display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; padding: 0 4px;"><span class="mdx-math-num" style="border-bottom: 1.5px solid currentColor; padding-bottom: 2px;">$1</span><span class="mdx-math-den" style="padding-top: 2px;">$2</span></span>');
    }

    // 5. Arrows & Directions (including equilibrium & stacked arrows)
    formatted = formatted
      .replace(/\\underset\{([^{}]*)\}\{\\overset\{([^{}]*)\}\{\\rightleftharpoons\}\}/g, (_m, bot, top) =>
        `<span class="mdx-math-arrow-labeled" style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; padding: 0 4px; font-size: 0.85em; line-height: 1;"><span style="font-size: 0.78em;">${top}</span><span style="font-size: 1.15em;">⇌</span><span style="font-size: 0.78em;">${bot}</span></span>`
      )
      .replace(/\\overset\{([^{}]*)\}\{([^{}]*)\}/g, (_m, top, base) =>
        `<span class="mdx-math-arrow-labeled" style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; padding: 0 3px; font-size: 0.88em; line-height: 1;"><span style="font-size: 0.75em;">${top}</span><span>${base}</span></span>`
      )
      .replace(/\\underset\{([^{}]*)\}\{([^{}]*)\}/g, (_m, bot, base) =>
        `<span class="mdx-math-arrow-labeled" style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; padding: 0 3px; font-size: 0.88em; line-height: 1;"><span>${base}</span><span style="font-size: 0.75em;">${bot}</span></span>`
      )
      .replace(/\\xrightleftharpoons\{([^{}]*)\}/g, (_m, label) => {
        const trimmed = label.trim();
        return trimmed ? `<span class="mdx-math-arrow-labeled" style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; padding: 0 4px; font-size: 0.88em;"><span style="font-size: 0.78em; line-height: 1.1; border-bottom: 1px solid currentColor; padding: 0 4px;">${trimmed}</span><span style="font-size: 1.1em; line-height: 0.85;">⇌</span></span>` : '⇌';
      })
      .replace(/\\rightleftharpoons\b/g, '⇌')
      .replace(/\\xrightarrow\{([^{}]*)\}/g, (_m, label) => {
        const trimmed = label.trim();
        return trimmed ? `<span class="mdx-math-arrow-labeled" style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; padding: 0 4px; font-size: 0.88em;"><span style="font-size: 0.78em; line-height: 1.1; border-bottom: 1px solid currentColor; padding: 0 4px;">${trimmed}</span><span style="font-size: 1.1em; line-height: 0.8;">→</span></span>` : '→';
      })
      .replace(/\\implies\b/g, '⟹')
      .replace(/\\Longleftrightarrow\b/g, '⟺')
      .replace(/\\Longrightarrow\b/g, '⟹')
      .replace(/\\Longleftarrow\b/g, '⟸')
      .replace(/\\(Long|long)?rightarrow\b/g, '→')
      .replace(/\\(Long|long)?leftarrow\b/g, '←')
      .replace(/\\(Long|long)?leftrightarrow\b/g, '⟺')
      .replace(/\\Rightarrow\b/g, '⇒')
      .replace(/\\Leftarrow\b/g, '⇐')
      .replace(/\\to\b/g, '→')
      .replace(/\\iff\b/g, '⟺')
      .replace(/\\uparrow\b/g, '↑')
      .replace(/\\downarrow\b/g, '↓');

    // 6. Greek Symbols & Big Operators
    formatted = formatted
      .replace(/\\sum\b/g, '∑')
      .replace(/\\prod\b/g, '∏')
      .replace(/\\Gamma\b/g, 'Γ')
      .replace(/\\gamma\b/g, 'γ')
      .replace(/\\Delta\b/g, 'Δ')
      .replace(/\\delta\b/g, 'δ')
      .replace(/\\Theta\b/g, 'Θ')
      .replace(/\\theta\b/g, 'θ')
      .replace(/\\Lambda\b/g, 'Λ')
      .replace(/\\lambda\b/g, 'λ')
      .replace(/\\Sigma\b/g, 'Σ')
      .replace(/\\sigma\b/g, 'σ')
      .replace(/\\Omega\b/g, 'Ω')
      .replace(/\\omega\b/g, 'ω')
      .replace(/\\Phi\b/g, 'Φ')
      .replace(/\\phi\b/g, 'φ')
      .replace(/\\Psi\b/g, 'Ψ')
      .replace(/\\psi\b/g, 'ψ')
      .replace(/\\Pi\b/g, 'Π')
      .replace(/\\pi\b/g, 'π')
      .replace(/\\alpha\b/g, 'α')
      .replace(/\\beta\b/g, 'β')
      .replace(/\\zeta\b/g, 'ζ')
      .replace(/\\kappa\b/g, 'κ')
      .replace(/\\mu\b/g, 'µ')
      .replace(/\\eta\b/g, 'η')
      .replace(/\\(var)?epsilon\b/g, 'ε')
      .replace(/\\rho\b/g, 'ρ')
      .replace(/\\tau\b/g, 'τ');

    // 7. Operators & Relations
    formatted = formatted
      .replace(/\\approx\b/g, '≈')
      .replace(/\\equiv\b/g, '≡')
      .replace(/\\propto\b/g, '∝')
      .replace(/\\sim\b/g, '∼')
      .replace(/\\times\b/g, '×')
      .replace(/\\cdot\b/g, '·')
      .replace(/\\bullet\b/g, '•')
      .replace(/\\pm\b/g, '±')
      .replace(/\\le(q)?\b/g, '≤')
      .replace(/\\ge(q)?\b/g, '≥')
      .replace(/\\lt\b/g, '&lt;')
      .replace(/\\gt\b/g, '&gt;')
      .replace(/\\gg\b/g, '≫')
      .replace(/\\ll\b/g, '≪')
      .replace(/\\neq\b/g, '≠')
      .replace(/\\infty\b/g, '∞')
      .replace(/\\prime\b/g, '′')
      .replace(/\\ddagger\b/g, '‡')
      .replace(/\\AA\b/g, 'Å')
      .replace(/\\circ\b/g, '°');

    // 8. Spacing & Functions
    formatted = formatted
      .replace(/\\qquad\b/g, '&emsp;&emsp;')
      .replace(/\\quad\b/g, '&emsp;')
      .replace(/\\[,; ]/g, '&nbsp;')
      .replace(/\\max\b/g, 'max')
      .replace(/\\ln\b/g, 'ln')
      .replace(/\\log\b/g, 'log');

    return formatted;
  }

  /**
   * Format bold, italic, code, links, math symbols
   */
  private formatInline(text: string): string {
    const tokens: string[] = [];
    const protect = (html: string): string => {
      const idx = tokens.length;
      tokens.push(html);
      return `\u0000IMDX_${idx}\u0000`;
    };

    let out = text
      // 1. Inline code (protect first so $ and * inside code are untouched)
      .replace(/`([^`]+)`/g, (_m, code) =>
        protect(`<code style="background: var(--color-surface-2, #f1f5f9); padding: 0.15rem 0.4rem; border-radius: 4px; font-family: monospace; font-size: 0.88em; color: #0284c7; border: 1px solid var(--color-border, #cbd5e1);">${code}</code>`)
      )
      // 2. Display math inside blockquote/inline line ($$...$$)
      .replace(/\$\$([^\n$]+?)\$\$/g, (_m, math) =>
        protect(`<span class="mdx-math-inline mdx-math-display-inline" style="display: inline-block; font-family: 'Cambria Math', 'Times New Roman', serif; font-size: 1.08em; color: var(--color-primary, #0284c7); padding: 0.25rem 0.35rem;">${this.formatMathContent(math.trim())}</span>`)
      )
      // 3. Inline math ($...$)
      .replace(/(?<!\$)\$(?!\$)([^\n$]+)(?<!\$)\$(?!\$)/g, (_m, math) =>
        protect(`<span class="mdx-math-inline" style="font-family: 'Cambria Math', 'Times New Roman', serif; font-size: 1.05em; color: var(--color-primary, #0284c7); padding: 0 2px;">${this.formatMathContent(math)}</span>`)
      )
      // 4. Markdown links [text](url) (excluding images ![alt](url))
      .replace(/(?<!!)\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, url) => {
        const isExternal = /^https?:\/\//i.test(url);
        const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${url}"${targetAttr} style="color: var(--color-primary, #0284c7); font-weight: 600; text-decoration: underline; text-underline-offset: 2px;">${label}</a>`;
      })
      // 5. Bold + Italic (hỗ trợ ***bold italic*** và **bold có chứa *italic* bên trong**)
      .replace(/\*\*\*((?:(?!\*\*\*).)+?)\*\*\*/g, '<strong style="font-weight: 700; color: var(--color-text, #0f172a);"><em>$1</em></strong>')
      .replace(/\*\*((?:(?!\*\*).)+?)\*\*/g, '<strong style="font-weight: 700; color: var(--color-text, #0f172a);">$1</strong>')
      .replace(/(?<!\*)\*([^*]+?)\*(?!\*)/g, '<em>$1</em>');

    // 6. Restore protected tokens
    if (tokens.length > 0) {
      out = out.replace(/\u0000IMDX_(\d+)\u0000/g, (_m, idx) => tokens[Number(idx)] ?? '');
    }
    return out;
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}

export const cliniMdxEngine = new CliniMdxEngine();
