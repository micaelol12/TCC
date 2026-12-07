import json
import re
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, PageBreak,
    KeepTogether, HRFlowable,
)
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'output/pdf/textos_de_teste_e_fontes.pdf'
OUT.parent.mkdir(parents=True, exist_ok=True)
DATA = json.loads((ROOT / 'pesquisa_exemplos/textos_teste.json').read_text(encoding='utf-8'))
for name, filename in [('Arial', 'arial.ttf'), ('ArialBold', 'arialbd.ttf'), ('ArialItalic', 'ariali.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(Path('C:/Windows/Fonts') / filename)))
pdfmetrics.registerFontFamily('Arial', normal='Arial', bold='ArialBold', italic='ArialItalic', boldItalic='ArialBold')

INK = colors.HexColor('#183044')
BLUE = colors.HexColor('#1b627b')
MUTED = colors.HexColor('#53616c')
LINE = colors.HexColor('#d4dfe4')
WIDTH, HEIGHT = A4
STYLES = {
    'eyebrow': ParagraphStyle('eyebrow', fontName='ArialBold', fontSize=9, leading=12, textColor=BLUE, spaceAfter=12),
    'cover': ParagraphStyle('cover', fontName='ArialBold', fontSize=32, leading=37, textColor=INK, spaceAfter=20),
    'intro': ParagraphStyle('intro', fontName='Arial', fontSize=11, leading=17, textColor=INK, spaceAfter=12),
    'section': ParagraphStyle('section', fontName='ArialBold', fontSize=23, leading=29, textColor=INK, spaceAfter=10, keepWithNext=True),
    'item': ParagraphStyle('item', fontName='ArialBold', fontSize=13, leading=18, textColor=BLUE, spaceBefore=8, spaceAfter=9, keepWithNext=True),
    'body': ParagraphStyle('body', fontName='Arial', fontSize=10.5, leading=14, textColor=INK, spaceAfter=6, allowWidows=0, allowOrphans=0),
    'bodytitle': ParagraphStyle('bodytitle', fontName='ArialBold', fontSize=11.5, leading=16, textColor=INK, spaceAfter=10, keepWithNext=True),
    'meta': ParagraphStyle('meta', fontName='Arial', fontSize=9, leading=13, textColor=MUTED, spaceAfter=3, keepWithNext=True),
    'url': ParagraphStyle('url', fontName='Arial', fontSize=8.2, leading=11.5, textColor=BLUE, spaceAfter=12, splitLongWords=True, keepWithNext=True),
    'note': ParagraphStyle('note', fontName='Arial', fontSize=9, leading=13.5, textColor=MUTED, spaceAfter=10),
}
TYPE_NAMES = {
    'trecho_literal_indice_tse': 'Trecho literal do índice do TSE',
    'trecho_literal': 'Trecho literal',
    'parafrase': 'Paráfrase',
    'texto_original_extraido_sem_parafrase': 'Texto original extraído sem paráfrase',
}

def clean(s):
    return str(s).translate(str.maketrans({'\u2010': '-', '\u2011': '-', '\u2012': '-', '\u2013': '-', '\u2014': '-', '\u2212': '-'}))

def para(s, style='body'):
    return Paragraph(escape(clean(s)).replace('\n', '<br/>'), STYLES[style])

def date_label(v):
    if not v:
        return 'Não informada no cadastro'
    match = re.fullmatch(r'(\d{4})-(\d{2})-(\d{2})', str(v))
    return '/'.join(reversed(match.groups())) if match else str(v)

class Document(BaseDocTemplate):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.entries = []

    def afterFlowable(self, flowable):
        if hasattr(flowable, 'bookmark'):
            key, title, level = flowable.bookmark
            self.canv.bookmarkPage(key)
            self.canv.addOutlineEntry(title, key, level=level, closed=False)
            self.entries.append({'id': key, 'titulo': title, 'pagina': self.page})

def page_canvas(canvas, doc):
    canvas.saveState()
    if doc.page > 1:
        canvas.setFont('ArialBold', 8)
        canvas.setFillColor(MUTED)
        canvas.drawString(22 * mm, HEIGHT - 15 * mm, 'TEXTOS DE TESTE E FONTES')
        canvas.setStrokeColor(LINE)
        canvas.line(22 * mm, HEIGHT - 18 * mm, WIDTH - 22 * mm, HEIGHT - 18 * mm)
    canvas.setStrokeColor(LINE)
    canvas.line(22 * mm, 17 * mm, WIDTH - 22 * mm, 17 * mm)
    canvas.setFont('Arial', 8)
    canvas.setFillColor(MUTED)
    canvas.drawString(22 * mm, 12 * mm, 'Corpus de testes | 28 textos | 06/12/2026')
    canvas.drawRightString(WIDTH - 22 * mm, 12 * mm, str(doc.page))
    canvas.restoreState()

doc = Document(str(OUT), pagesize=A4, leftMargin=22 * mm, rightMargin=22 * mm,
               topMargin=25 * mm, bottomMargin=23 * mm,
               title='Textos de teste e respectivas fontes', author='Projeto TCC',
               subject='Corpus de 18 textos pequenos e 10 textos grandes com fontes registradas',
               pageCompression=1)
frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
doc.addPageTemplates(PageTemplate(id='main', frames=frame, onPage=page_canvas))
story = []
story += [Spacer(1, 22 * mm), para('PROJETO TCC  /  CORPUS DE TESTES', 'eyebrow'),
          para('Textos de teste<br/>e respectivas fontes'.replace('<br/>', '\n'), 'cover'),
          para('28 textos completos, organizados em dois grupos: 18 textos pequenos e 10 textos grandes.', 'intro'),
          HRFlowable(width='100%', thickness=1, color=LINE), Spacer(1, 9 * mm),
          para('Conteúdo do documento', 'item'),
          para('1. Textos pequenos - itens 01 a 18\n2. Textos grandes - itens 01 a 10', 'intro'),
          Spacer(1, 8 * mm),
          para('Cada item apresenta o texto usado nos testes, o nome da fonte, o endereço eletrônico, a data registrada e o tipo de reprodução (trecho literal, paráfrase ou texto original extraído).', 'intro'),
          para('Nos textos pequenos, há 6 trechos identificados como literais e 12 paráfrases. Os 10 textos grandes estão cadastrados como textos originais extraídos sem paráfrase.', 'intro'),
          Spacer(1, 8 * mm),
          para('Base: pesquisa_exemplos/textos_teste.json. Fontes e classificações reproduzidas conforme o cadastro do projeto. Os links não foram verificados nesta exportação. A diagramação foi adaptada para leitura e os travessões foram padronizados como hífens.', 'note'),
          para('Gerado em 6 de dezembro de 2026.', 'note')]

for group, title, singular in [('textos_pequenos', '1. Textos pequenos', 'Texto pequeno'), ('textos_grandes', '2. Textos grandes', 'Texto grande')]:
    story.append(PageBreak())
    heading = para(title, 'section')
    heading.bookmark = (group, title, 0)
    story.append(heading)
    story.append(para(f'{len(DATA[group])} textos | Conteúdo completo e fontes registradas', 'note'))
    for i, item in enumerate(DATA[group], 1):
        if group == 'textos_grandes' and i > 1:
            story.append(PageBreak())
        key = f'{group}_{i:03d}'
        label = f'{singular} {i:02d}'
        head = para(label, 'item')
        head.bookmark = (key, label, 1)
        blocks = [head]
        source = item['fonte']
        blocks.append(Paragraph(f'<b>Fonte:</b> {escape(clean(source["nome"]))}', STYLES['meta']))
        blocks.append(Paragraph(f'<b>Data registrada:</b> {escape(date_label(item.get("data")))}', STYLES['meta']))
        blocks.append(Paragraph(f'<b>Tipo:</b> {escape(TYPE_NAMES.get(source["tipo_texto"], source["tipo_texto"]))}', STYLES['meta']))
        url = escape(source['url'], {'"': '&quot;'})
        blocks.append(Paragraph(f'<link href="{url}">{escape(source["url"])}</link>', STYLES['url']))
        paragraphs = re.split(r'\n\s*\n', item['texto'].strip())
        for j, p in enumerate(paragraphs):
            blocks.append(para(p, 'bodytitle' if group == 'textos_grandes' and j == 0 else 'body'))
        if group == 'textos_pequenos':
            blocks.extend([Spacer(1, 3 * mm), HRFlowable(width='100%', thickness=0.5, color=LINE), Spacer(1, 3 * mm)])
            story.append(KeepTogether(blocks))
        else:
            story.extend(blocks)

doc.build(story)
reader = PdfReader(str(OUT))
page_texts = []
for page_number, page in enumerate(reader.pages, 1):
    raw = page.extract_text()
    prefix = ('TEXTOS DE TESTE E FONTES\n' if page_number > 1 else '')
    prefix += f'Corpus de testes | 28 textos | 06/12/2026\n{page_number}\n'
    assert raw.startswith(prefix), f'Cabeçalho inesperado: página {page_number}'
    page_texts.append(raw[len(prefix):])
extracted = '\n'.join(page_texts)
compact = lambda s: re.sub(r'\s+', '', clean(s))
all_text = compact(extracted)
missing = []
for group, items in DATA.items():
    for i, item in enumerate(items, 1):
        if compact(item['texto']) not in all_text:
            missing.append(f'{group}_{i:03d}')
        assert compact(item['fonte']['nome']) in all_text
        assert compact(item['fonte']['url']) in all_text
assert not missing, f'Textos divergentes ou incompletos: {missing}'
links = sum(len(p.get('/Annots', [])) for p in reader.pages)
report = {'arquivo': str(OUT), 'paginas': len(reader.pages), 'textos_validados': 28,
          'anotacoes_de_link': links, 'entradas': doc.entries}
(ROOT / 'tmp/pdfs/validacao_textos_fontes.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(report, ensure_ascii=False, indent=2))
