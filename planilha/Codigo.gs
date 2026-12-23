/**
 * Donlee Assistencial – Contratação online
 * Recebe as propostas do formulário, guarda na aba "Propostas" e devolve
 * um código curto. Também devolve a proposta pelo código, para o link curto abrir.
 *
 * Cole este código em Extensões → Apps Script da planilha e implante como
 * "App da Web" (Executar como: Eu · Quem pode acessar: Qualquer pessoa).
 */

const ABA = 'Propostas';
const CAB = ['Código', 'Recebida em', 'Status', 'Consultor', 'WhatsApp do consultor', 'Plano',
  'Titular', 'CPF', 'Nascimento', 'Telefone 1', 'Telefone 2', 'E-mail', 'Cidade/UF',
  'Seguro de vida', 'Participantes', 'Pets', 'Valor da cotação', '1ª mensalidade', 'Pagamento da 1ª', 'Vencimento do carnê', 'Proposta', 'Dados (não editar)'];

function aba_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ABA);
  if (!sh) sh = ss.insertSheet(ABA);
  if (sh.getLastRow() === 0) {
    sh.appendRow(CAB);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, CAB.length).setFontWeight('bold').setBackground('#d6212b').setFontColor('#ffffff');
    sh.hideColumns(CAB.length);
  }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Guarda como texto (o apóstrofo fica invisível): evita que datas e números
// mudem de formato e que alguém injete fórmulas pelo formulário.
function txt_(v) {
  if (v === null || v === undefined || v === '') return '';
  return "'" + String(v).slice(0, 500);
}

function novoCodigo_(sh) {
  const colA = sh.getRange('A:A');
  for (;;) {
    const id = Utilities.getUuid().replace(/-/g, '').slice(0, 12).toUpperCase();
    if (!colA.createTextFinder(id).matchEntireCell(true).findNext()) return id;
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '';
    if (raw.length > 60000) return json_({ ok: false, erro: 'tamanho' });
    const body = JSON.parse(raw);
    const d = body.dados;
    if (body.acao !== 'salvar' || !d || !d.t || !d.t.nome) return json_({ ok: false, erro: 'dados' });
    const base = String(body.base || '').slice(0, 200);

    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const sh = aba_();
      const id = novoCodigo_(sh);
      const t = d.t || {}, ct = d.ct || {}, en = d.e || {}, pg = d.pg || {}, c = d.cons || {};
      const link = /^https:\/\//.test(base) ? base + '#' + id : '';
      sh.appendRow([
        txt_(id), new Date(), 'Nova', txt_(c.nome), txt_(c.wa), txt_(c.plano),
        txt_(t.nome), txt_(t.cpf), txt_(t.nasc), txt_(ct.tel1), txt_(ct.tel2), txt_(ct.email),
        txt_([en.cidade, en.uf].filter(String).join(' - ')),
        txt_((d.seg || {}).titular),
        d.temPart === 'Sim' ? (d.parts || []).length : 0,
        d.temPet === 'Sim' ? (d.pets || []).length : 0,
        txt_(pg.valor), txt_(pg.data1), txt_(pg.meio), txt_(pg.venc), link, "'" + JSON.stringify(d)
      ]);
      return json_({ ok: true, id: id });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return json_({ ok: false, erro: 'falha' });
  }
}

function doGet(e) {
  const id = String((e && e.parameter && e.parameter.id) || '').toUpperCase();
  if (!id) return json_({ ok: true, servico: 'Donlee Assistencial – contratação' });
  if (!/^[A-Z0-9]{8,16}$/.test(id)) return json_({ ok: false, erro: 'codigo' });
  const sh = aba_();
  const cel = sh.getRange('A:A').createTextFinder(id).matchEntireCell(true).findNext();
  if (!cel) return json_({ ok: false, erro: 'nao_encontrada' });
  const dados = sh.getRange(cel.getRow(), CAB.length).getValue();
  return json_({ ok: true, dados: JSON.parse(dados) });
}
