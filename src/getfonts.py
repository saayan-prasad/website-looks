# Downloads the Latin part of each font once, so the looks work offline.
import re,subprocess,pathlib,sys
F="""Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900
Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700
Instrument+Serif:ital@0;1
EB+Garamond:ital,wght@0,400..700;1,400..700
DM+Sans:wght@300..800
Space+Grotesk:wght@300..700
IBM+Plex+Sans:wght@400;500;600
IBM+Plex+Mono:wght@400;500;600
JetBrains+Mono:wght@400..700
Caveat:wght@400..700
Bricolage+Grotesque:wght@300..800
Figtree:wght@300..800
Nunito:wght@400..900
Archivo:wdth,wght@62..125,300..900
Libre+Franklin:wght@300..900
Playfair+Display:ital,wght@0,400..900;1,400..900
Karla:wght@300..800
Patrick+Hand
Bitter:wght@300..800
Young+Serif
Outfit:wght@300..800
Manrope:wght@300..800
Literata:ital,opsz,wght@0,7..72,300..700;1,7..72,300..700
Courier+Prime:wght@400;700
Syne:wght@500..800
Public+Sans:wght@300..800
Cabin+Sketch:wght@400;700
Gabarito:wght@400..800""".split("\n")
if len(sys.argv)>1: F=sys.argv[1:]  # fetch only the fonts named
out=pathlib.Path(__file__).parent.parent/"fonts"; css=""
def get(u): return subprocess.run(["curl","-sfL","-m","40","-A","Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36",u],capture_output=True).stdout
for f in F:
    c=get("https://fonts.googleapis.com/css2?family="+f+"&display=swap").decode(); n=0; slug=f.split(":")[0].replace("+","-").lower()
    mine=""
    for m in re.finditer(r"/\* latin \*/\s*(@font-face \{.*?\})",c,re.S):
        b=m.group(1); u=re.search(r"url\((.*?)\)",b).group(1); n+=1
        (out/f"{slug}-{n}.woff2").write_bytes(get(u)); mine+=b.replace(u,f"{slug}-{n}.woff2")+"\n"
    (out/f"{slug}.css").write_text(mine); print(slug,n)
