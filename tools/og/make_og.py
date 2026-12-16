# 언어별 링크 미리보기 그림(1200x630): store/feature_1024x500(_en).png를 키워 만들어요.
# 일본어는 원본 글자 자리를 하늘색으로 메운 뒤 일본어 제목·부제를 같은 모양으로 얹어요.
# 사용: python3 tools/og/make_og.py <글꼴 폴더>   (M PLUS Rounded 1c, OFL)  → assets/og.jpg, og-en.jpg, og-ja.jpg
import sys
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageFilter

FD = sys.argv[1].rstrip("/") + "/"
W, H = 1200, 630
ko = Image.open("store/feature_1024x500.png").convert("RGB")
en = Image.open("store/feature_1024x500_en.png").convert("RGB")


def to_og(im):
    s = H / im.height
    im = im.resize((round(im.width * s), H), Image.LANCZOS)
    x = (im.width - W) // 2
    return im.crop((x, 0, x + W, H))


# 글자 자리: 한국어판과 영어판이 다른 곳(두 제목의 합) + 여유
diff = ImageChops.difference(ko, en).convert("L").point(lambda v: 255 if v > 40 else 0)
x0, y0, x1, y1 = diff.getbbox()
x0, y0, x1, y1 = max(0, x0 - 14), max(0, y0 - 10), min(ko.width, x1 + 14), min(ko.height, y1 + 12)
print("text box", (x0, y0, x1, y1))

base = ko.copy()
# 원본 제목 자리를 로고 판으로 덮어요: 짙은 남색 판 + 금색 테두리 (그림 일부는 비쳐 보이게)
plate = (x0 + 4, y0 - 4, x1 - 4, y1 - 14)
sh = Image.new("L", base.size, 0)
ImageDraw.Draw(sh).rounded_rectangle((plate[0] + 4, plate[1] + 8, plate[2] + 4, plate[3] + 8), radius=28, fill=140)
base.paste((0, 0, 0), (0, 0), sh.filter(ImageFilter.GaussianBlur(10)))
pm = Image.new("L", base.size, 0)
ImageDraw.Draw(pm).rounded_rectangle(plate, radius=28, fill=255)
grad = Image.new("RGB", base.size)
gd = ImageDraw.Draw(grad)
for yy in range(plate[1], plate[3] + 1):
    t = (yy - plate[1]) / (plate[3] - plate[1])
    gd.line([(0, yy), (base.width, yy)], fill=(round(44 - 22 * t), round(34 - 14 * t), round(88 - 40 * t)))
base.paste(grad, (0, 0), pm)
ImageDraw.Draw(base).rounded_rectangle(plate, radius=28, outline=(255, 200, 70), width=4)
ImageDraw.Draw(base).rounded_rectangle((plate[0] + 7, plate[1] + 7, plate[2] - 7, plate[3] - 7), radius=22, outline=(255, 230, 150, 90), width=1)
y0 = plate[1] + 10
d = ImageDraw.Draw(base)
cx = (x0 + x1) // 2
title, sub = "ヒーローレーン", "4レーン戦略カードバトル"
tf = ImageFont.truetype(FD + "MPLUSRounded1c-ExtraBold.ttf", 64)
while tf.getlength(title) > (x1 - x0) - 20:
    tf = ImageFont.truetype(FD + "MPLUSRounded1c-ExtraBold.ttf", tf.size - 2)
# 원본처럼: 금색 글자 + 진한 갈색 테두리 + 아래 그림자
ty = y0 + 6
tw = tf.getlength(title)
d.text((cx - tw / 2 + 3, ty + 5), title, font=tf, fill=(70, 30, 5), stroke_width=7, stroke_fill=(70, 30, 5))
d.text((cx - tw / 2, ty), title, font=tf, fill=(255, 205, 64), stroke_width=7, stroke_fill=(92, 44, 12))
# 위쪽 밝은 띠(그라데이션 느낌)
hl = Image.new("L", base.size, 0)
ImageDraw.Draw(hl).text((cx - tw / 2, ty), title, font=tf, fill=255)
band = Image.new("L", base.size, 0)
ImageDraw.Draw(band).rectangle((0, ty, base.width, ty + int(tf.size * 0.55)), fill=110)
hl = ImageChops.multiply(hl, band)
base.paste((255, 244, 170), (0, 0), hl)
sf = ImageFont.truetype(FD + "MPLUSRounded1c-Bold.ttf", 22)
sw = sf.getlength(sub)
py = ty + tf.size + 34
d.rounded_rectangle((cx - sw / 2 - 18, py, cx + sw / 2 + 18, py + 38), radius=19, fill=(24, 28, 60), outline=(255, 255, 255), width=2)
d.text((cx - sw / 2, py + 6), sub, font=sf, fill=(255, 255, 255))

for name, im in [("og.jpg", ko), ("og-en.jpg", en), ("og-ja.jpg", base)]:
    to_og(im).save("assets/" + name, quality=86, optimize=True, progressive=True)
    print("wrote assets/" + name)
