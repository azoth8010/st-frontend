// ============================================================
// 赛博武侠 · [ROOT] 底层覆写（原金手指完整 9 页签收编版）
// 保存前重读最新楼层 + 乐观锁快照比对 + 5 条实时派生自动重算
// ============================================================

import { 安全更新最新楼层变量, 计算境界信息 } from '../adapter.js';
import { 底层覆写配置 } from './root-schema.js';
import { 渲染顶栏 } from './apps-social.js';

function el(doc, tag, cls, text) {
  const n = doc.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

function 按钮(doc, cls, text, onClick) {
  const b = el(doc, 'button', cls, text);
  b.type = 'button';
  if (typeof onClick === 'function') b.addEventListener('click', onClick);
  return b;
}

function 取路径(obj, path) {
  return String(path || '').split('.').reduce((a, k) => (a == null ? undefined : a[k]), obj);
}

function 设路径(obj, path, val) {
  const keys = String(path || '').split('.');
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') return;
    if (!cur[k] || typeof cur[k] !== 'object') cur[k] = {};
    cur = cur[k];
  }
  const last = keys[keys.length - 1];
  if (last === '__proto__' || last === 'constructor' || last === 'prototype') return;
  cur[last] = val;
}

function 深拷贝(v) {
  return JSON.parse(JSON.stringify(v === undefined ? null : v));
}

export function 实时计算派生(draft) {
  const out = {};
  for (const rule of 底层覆写配置.派生) {
    let val = Number(rule.常数) || 0;
    for (const term of rule.项) {
      const raw = 取路径(draft, term.路径);
      const n = Number.isFinite(Number(raw)) ? Number(raw) : (Number(term.缺省) || 0);
      val += n * (Number(term.系数) || 0);
    }
    val = Math.round(val);
    if (rule.min !== undefined) val = Math.max(rule.min, val);
    if (rule.max !== undefined) val = Math.min(rule.max, val);
    out[rule.目标] = val;
  }
  out['玩家.派生.境界'] = 计算境界信息(out['玩家.派生.战力值']).name;
  return out;
}

function 收集配置路径() {
  const paths = [];
  for (const page of 底层覆写配置.页) {
    for (const grp of page.分组) {
      for (const f of grp.字段) {
        if (!f.只读 && f.路径) paths.push(f);
      }
    }
  }
  return paths;
}

export function 保存底层覆写(win, draft, baseSnapshotJson) {
  const writable = 收集配置路径();
  return 安全更新最新楼层变量((sd) => {
    for (const f of writable) {
      let val = 取路径(draft, f.路径);
      if (f.类型 === 'map') {
        const cleanMap = val && typeof val === 'object' ? 深拷贝(val) : {};
        if (f.清空 && f.清空.键) {
          for (const [k, row] of Object.entries(cleanMap)) {
            if (row && typeof row === 'object' && Number(row[f.清空.键]) <= Number(f.清空.小于等于 || 0)) {
              delete cleanMap[k];
            }
          }
        }
        设路径(sd, f.路径, cleanMap);
      } else if (f.类型 === 'number') {
        let n = Number(val);
        if (!Number.isFinite(n)) n = 0;
        if (f.min !== undefined) n = Math.max(f.min, n);
        if (f.max !== undefined) n = Math.min(f.max, n);
        设路径(sd, f.路径, n);
      } else if (f.类型 === 'bool') {
        设路径(sd, f.路径, Boolean(val));
      } else {
        const s = val === null || val === undefined ? '' : String(val);
        设路径(sd, f.路径, f.空为null && s.trim() === '' ? null : s);
      }
    }
  }, { win, expectedSnapshot: baseSnapshotJson });
}

export function 渲染底层覆写页(ctx) {
  const { doc, mount, snap, ui, win, toast, rerender, onToggleMode } = ctx;
  if (!ui.rootDraft) {
    ui.rootDraft = 深拷贝(snap);
    ui.rootBaseSnap = JSON.stringify(snap);
  }
  if (!ui.rootTab) ui.rootTab = '玩家';

  const modeBtn = 按钮(doc, 't-ab-btn', ui.mode === 'wide' ? '切手机' : '切平板', onToggleMode);
  const reloadBtn = 按钮(doc, 't-ab-btn', '重读', () => {
    ui.rootDraft = 深拷贝(snap);
    ui.rootBaseSnap = JSON.stringify(snap);
    toast('已重读最新楼层数据');
    rerender();
  });

  mount.appendChild(渲染顶栏(doc, '底层覆写', {
    isRoot: true,
    onBack: () => { ui.app = 'home'; rerender(); },
    actions: [reloadBtn, modeBtn],
  }));

  const sc = el(doc, 'div', 't-scroll');
  sc.appendChild(el(doc, 'div', 't-lock-bar', '保存前重读最新楼层 + 乐观锁快照比对 + 5 条实时派生自动重算'));

  const tabs = el(doc, 'div', 't-htabs');
  底层覆写配置.页.forEach((p) => {
    tabs.appendChild(按钮(doc, 't-chip' + (ui.rootTab === p.名 ? ' is-on' : ''), p.名, () => {
      ui.rootTab = p.名;
      rerender();
    }));
  });
  sc.appendChild(tabs);

  const roNodes = {};
  const 更新只读派生 = () => {
    const derived = 实时计算派生(ui.rootDraft);
    for (const [path, node] of Object.entries(roNodes)) {
      if (node && derived[path] !== undefined) node.textContent = String(derived[path]);
    }
  };

  const curPage = 底层覆写配置.页.find((p) => p.名 === ui.rootTab) || 底层覆写配置.页[0];
  curPage.分组.forEach((grp) => {
    const card = el(doc, 'div', 't-card');
    card.appendChild(el(doc, 'b', '', grp.名));
    const grid = el(doc, 'div', grp.列 === 2 ? 't-form-grid' : '');
    if (grp.列 !== 2) {
      grid.style && (grid.style.display = 'flex', grid.style.flexDirection = 'column', grid.style.gap = '8px');
    }

    grp.字段.forEach((f) => {
      if (f.类型 === 'map') {
        const curObj = 取路径(ui.rootDraft, f.路径) || {};
        if (!curObj || typeof curObj !== 'object') 设路径(ui.rootDraft, f.路径, {});
        const mapObj = 取路径(ui.rootDraft, f.路径) || {};
        const keys = Object.keys(mapObj);

        if (!keys.length) card.appendChild(el(doc, 'div', 't-muted', f.空提示 || '暂无条目。'));
        keys.forEach((k) => {
          const item = el(doc, 'div', 't-map-item');
          const ih = el(doc, 'div', 't-row-sp');
          ih.appendChild(el(doc, 'b', '', k));
          if (f.可删) {
            ih.appendChild(按钮(doc, 't-btn is-mini is-danger', '删除', () => {
              delete mapObj[k];
              rerender();
            }));
          }
          item.appendChild(ih);

          const subGrid = el(doc, 'div', 't-form-grid');
          (f.子字段 || []).forEach((sf) => {
            const field = el(doc, 'div', 't-field');
            field.appendChild(el(doc, 'label', '', sf.键));
            const rowData = mapObj[k] && typeof mapObj[k] === 'object' ? mapObj[k] : (mapObj[k] = {});
            if (sf.类型 === 'bool') {
              const chk = el(doc, 'input');
              chk.type = 'checkbox';
              chk.checked = Boolean(rowData[sf.键]);
              chk.addEventListener('change', () => { rowData[sf.键] = Boolean(chk.checked); });
              field.appendChild(chk);
            } else if (sf.类型 === 'select') {
              const sel = el(doc, 'select', 't-select');
              (sf.选项 || []).forEach((opv) => {
                const op = el(doc, 'option', '', String(opv));
                op.value = String(opv);
                if (String(rowData[sf.键] ?? '') === String(opv)) op.selected = true;
                sel.appendChild(op);
              });
              sel.addEventListener('change', () => { rowData[sf.键] = sel.value; });
              field.appendChild(sel);
            } else {
              const inp = el(doc, 'input', 't-input');
              inp.type = sf.类型 === 'number' ? 'number' : 'text';
              if (sf.min !== undefined) inp.min = String(sf.min);
              if (sf.max !== undefined) inp.max = String(sf.max);
              inp.value = String(rowData[sf.键] ?? '');
              inp.addEventListener('input', () => {
                rowData[sf.键] = sf.类型 === 'number' ? (Number(inp.value) || 0) : inp.value;
              });
              field.appendChild(inp);
            }
            subGrid.appendChild(field);
          });
          item.appendChild(subGrid);
          grid.appendChild(item);
        });

        if (f.可增) {
          const addRow = el(doc, 'div', 't-row');
          const addInp = el(doc, 'input', 't-input');
          addInp.style && (addInp.style.flex = '1', addInp.style.minWidth = '0');
          addInp.placeholder = f.增提示 || '输入新键名';
          addRow.appendChild(addInp);
          addRow.appendChild(按钮(doc, 't-btn is-mini is-lime', '添加', () => {
            const nk = String(addInp.value || '').trim();
            if (!nk) { toast('请先输入键名'); return; }
            if (nk === '__proto__' || nk === 'constructor' || nk === 'prototype') return;
            const target = 取路径(ui.rootDraft, f.路径) || {};
            if (target[nk]) { toast('键名已存在'); return; }
            const fresh = {};
            (f.子字段 || []).forEach((sf) => {
              fresh[sf.键] = sf.类型 === 'number' ? 0 : (sf.类型 === 'bool' ? false : (sf.类型 === 'select' && sf.选项?.[0] ? sf.选项[0] : ''));
            });
            target[nk] = fresh;
            设路径(ui.rootDraft, f.路径, target);
            rerender();
          }));
          grid.appendChild(addRow);
        }
        return;
      }

      const field = el(doc, 'div', 't-field');
      field.appendChild(el(doc, 'label', '', f.标签 + (f.提示 ? `（${f.提示}）` : '')));
      if (f.只读) {
        const ro = el(doc, 'div', 't-ro' + (f.路径 === '玩家.派生.战力值' ? ' is-power' : ''), '');
        roNodes[f.路径] = ro;
        field.appendChild(ro);
      } else if (f.类型 === 'bool') {
        const lbl = el(doc, 'label', 't-check-row');
        const chk = el(doc, 'input');
        chk.type = 'checkbox';
        chk.checked = Boolean(取路径(ui.rootDraft, f.路径));
        chk.addEventListener('change', () => { 设路径(ui.rootDraft, f.路径, Boolean(chk.checked)); });
        lbl.appendChild(chk);
        lbl.appendChild(doc.createTextNode(f.标签));
        field.appendChild(lbl);
      } else if (f.类型 === 'select') {
        const sel = el(doc, 'select', 't-select');
        const curV = 取路径(ui.rootDraft, f.路径);
        (f.选项 || []).forEach((o) => {
          const isObj = o && typeof o === 'object';
          const op = el(doc, 'option', '', isObj ? o.标签 : String(o));
          op.value = String(isObj ? o.值 : o);
          if (String(curV) === String(isObj ? o.值 : o)) op.selected = true;
          sel.appendChild(op);
        });
        sel.addEventListener('change', () => {
          const rawO = (f.选项 || []).find((o) => String(o && typeof o === 'object' ? o.值 : o) === sel.value);
          设路径(ui.rootDraft, f.路径, rawO && typeof rawO === 'object' ? rawO.值 : sel.value);
        });
        field.appendChild(sel);
      } else {
        const inp = el(doc, 'input', 't-input');
        inp.type = f.类型 === 'number' ? 'number' : 'text';
        if (f.min !== undefined) inp.min = String(f.min);
        if (f.max !== undefined) inp.max = String(f.max);
        const curV = 取路径(ui.rootDraft, f.路径);
        inp.value = curV === null || curV === undefined ? '' : String(curV);
        inp.addEventListener('input', () => {
          if (f.类型 === 'number') {
            设路径(ui.rootDraft, f.路径, Number(inp.value) || 0);
            更新只读派生();
          } else {
            设路径(ui.rootDraft, f.路径, f.空为null && inp.value.trim() === '' ? null : inp.value);
          }
        });
        field.appendChild(inp);
      }
      grid.appendChild(field);
    });

    card.appendChild(grid);
    sc.appendChild(card);
  });

  更新只读派生();

  const saveBtn = 按钮(doc, 't-btn is-lime', '校验并写入最新楼层', () => {
    const res = 保存底层覆写(win, ui.rootDraft, ui.rootBaseSnap);
    if (!res.ok) {
      toast(res.error);
      return;
    }
    ui.rootDraft = 深拷贝(res.stat);
    ui.rootBaseSnap = JSON.stringify(res.stat);
    toast('已写入最新楼层并同步派生');
    rerender();
  });
  sc.appendChild(saveBtn);
  mount.appendChild(sc);
}
