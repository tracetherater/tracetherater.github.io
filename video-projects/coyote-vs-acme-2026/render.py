#!/usr/bin/env python3
"""Render a branded vertical Trace The Rater commentary video."""
import argparse, os, subprocess, tempfile
from PIL import Image, ImageDraw, ImageFont

BLUE=(20,35,255,255); YELLOW=(255,232,0,255); BLACK=(5,5,8,255); PAPER=(250,248,238,255)
FONT_B="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_R="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
CARDS=[
 ("TRACE THE RATER • MEDIA & LIFESTYLE","THE FUTURE OF LOONEY TUNES","A NEW STREAMING CHAPTER"),
 ("STREAMING NEWS","COYOTE VS. ACME","PARAMOUNT+ • DECEMBER 18, 2026"),
 ("A CARTOON LEGACY","FROM NICKELODEON TO WARNER BROS.","THE HISTORY BEHIND THE CHARACTERS"),
 ("A NEW CORPORATE CHAPTER","PARAMOUNT+ MEETS HBO MAX","TWO STREAMING BRANDS • ONE PARENT COMPANY"),
 ("PERSONAL FAVORITE","THE DAY THE EARTH BLEW UP","A THEATRICAL EXPERIENCE WORTH CELEBRATING"),
 ("THE BIGGER QUESTION","WHAT COMES NEXT FOR ANIMATION?","CREATORS AND CHARACTERS DESERVE INVESTMENT"),
 ("TRACE THE RATER","DING DING DING!","MEDIA • FILM • TELEVISION • CULTURE"),
]
STARTS=[0,8,19,31,43,56,69]; ENDS=[8,19,31,43,56,69,80]
def ft(n): return ImageFont.truetype(FONT_B,n)
def make_card(path,kicker,title,sub,num):
    im=Image.new("RGBA",(720,347),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle((28,24,700,325),radius=10,fill=(0,0,0,105))
    d.rounded_rectangle((20,14,692,311),radius=7,fill=PAPER,outline=BLACK,width=4)
    d.rectangle((20,14,692,64),fill=BLACK); d.text((44,27),kicker.upper(),font=ImageFont.truetype(FONT_B,20),fill=YELLOW)
    d.line((44,78,668,78),fill=(25,25,25,255),width=2)
    f=ImageFont.truetype(FONT_B,45); lines=[]; line=""
    for word in title.split():
        test=(line+" "+word).strip()
        if d.textbbox((0,0),test,font=f)[2]>570 and line: lines.append(line); line=word
        else: line=test
    if line: lines.append(line)
    y=93
    for ln in lines[:2]: d.text((44,y),ln,font=f,fill=BLACK); y+=53
    d.rounded_rectangle((44,252,672,292),radius=4,fill=BLUE)
    sf=ImageFont.truetype(FONT_B,17)
    while d.textbbox((0,0),sub,font=sf)[2]>590 and sf.size>12: sf=ImageFont.truetype(FONT_B,sf.size-1)
    d.text((58,261),sub,font=sf,fill=(255,255,255,255))
    d.ellipse((620,92,664,136),fill=YELLOW,outline=BLACK,width=3)
    d.text((634,100),str(num),font=ImageFont.truetype(FONT_B,23),fill=BLACK)
    im.save(path)

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--video",required=True); ap.add_argument("--logo",required=True); ap.add_argument("--output",default="ttr-short.mp4")
    a=ap.parse_args()
    with tempfile.TemporaryDirectory() as td:
        logo=Image.open(a.logo).convert("RGBA"); logo.thumbnail((250,116)); lp=os.path.join(td,"logo.png"); logo.save(lp)
        for i,c in enumerate(CARDS,1): make_card(os.path.join(td,f"card{i}.png"),*c,i)
        cmd=["ffmpeg","-y","-i",a.video,"-i",lp]
        for i in range(1,8): cmd += ["-loop","1","-t","80","-i",os.path.join(td,f"card{i}.png")]
        f=[]
        f += ["[0:v]scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,eq=contrast=1.04:saturation=1.04,setsar=1[base]",
              "color=c=black@0.68:s=720x126:d=80,format=rgba[head]","[base][head]overlay=0:0:shortest=1[v0]",
              "[1:v]scale=220:-1,format=rgba,colorchannelmixer=aa=0.98[logo]","[v0][logo]overlay=24:12[v1]",
              "color=c=0x101018@0.82:s=720x62:d=80,format=rgba[foot]","[v1][foot]overlay=0:1218[v2]"]
        prev="v2"
        for i,(st,en) in enumerate(zip(STARTS,ENDS),1):
            f.append(f"[{i+1}:v]scale=720:347,format=rgba,fade=t=in:st=0:d=0.35:alpha=1,fade=t=out:st={en-st-0.35}:d=0.35:alpha=1[c{i}]")
            nxt=f"v{i+2}"; f.append(f"[{prev}][c{i}]overlay=x=0:y=155:enable=between(t\\,{st}\\,{en}):eof_action=pass[{nxt}]"); prev=nxt
        f.append(f"[{prev}]drawtext=fontfile={FONT_B}:text='TRACETHERATER.STUDIO':fontcolor=white:fontsize=20:x=(w-text_w)/2:y=1238:shadowcolor=black:shadowx=2:shadowy=2[vout]")
        cmd += ["-filter_complex",";".join(f),"-map","[vout]","-map","0:a:0","-t","80","-r","24","-c:v","libx264","-preset","ultrafast","-crf","24","-pix_fmt","yuv420p","-c:a","aac","-b:a","160k","-movflags","+faststart",a.output]
        subprocess.run(cmd,check=True)
if __name__=="__main__": main()
