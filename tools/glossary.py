"""Builds world/16_glossary.md from every named entry in the world files.
The app has the same builder (buildGlossary in app/src/main/assets/world.js); keep the two in step — tests compare them."""
import glob, re, os, sys
root = sys.argv[1]
TYPE = {"02":"realm/concept","03":"region/feature","04":"place","05":"people","06":"culture/religion/language",
        "07":"faction","08":"person/being","09":"creature/plant","10":"power/magic/invention","11":"item/material",
        "12":"event/era","13":"government","14":"situation","22":"biological atlas","23":"creature biology","24":"pathology"}
MEAN_KEYS = ["Role / title","Location on the map","Type (animal, monster, spirit, beast, etc.)","Type","Type (race, species, ancestry, hybrid):","What it is","What it does","Who they are",
             "Properties","Effect","Form of rule","What is happening","Who practices it","Followers","Speakers","Appearance","Appearance and size","Defining events","Date","Kind"]
MISHEARS = {"Merci":"Mercy","Vail":"Veil, Vale","Luxna":"Lux na, Luxnah","Marrow":"Mirror","Ichor":"Icor, Iker",
            "Tithe":"Tide","Tether":"Teather","Kiln":"Kill","Hush":"—","Strata":"Strada","Lull":"Lol","Hogt'eg":"Hog teg, Hogtag, Smoke","Grask":"Grasp"}
EXTRA = [("Marrow","world","the world itself","01"),("Ichor","concept","the beings' leftover power; sits outside physics","02"),
         ("The Draw","concept","what people call magic in-world","10"),("Husk","creature","a body raised by Pall","09"),
         ("Tither","person","a caster of Tithe","10"),("AV","calendar","years After Varric's crowning","12"),
         ("Being","concept","the in-world word for the gods Hunter calls the Ancients","08"),
         ("Ancients, the","out-of-world label","Hunter's name for the gods; never used in-world","01")]
SKIP = {"Rules shared by all ten","The Ancients and Physics","The Creation (fission version)","The Creation"}
norm = lambda n: n[4:] if n.lower().startswith("the ") else n
entries = []
for f in sorted(glob.glob(os.path.join(root,"[0-9][0-9]_*.md"))):
    num = os.path.basename(f)[:2]
    if num in ("01","15","16","20","21"): continue
    lines = open(f).read().split("\n")
    for i,l in enumerate(lines):
        m = re.match(r"^#{3,4} (.+?) `\[(\w+)\]`", l)
        if not m or m.group(1).startswith("[") or m.group(1) in SKIP: continue
        name = re.sub(r"^\d+\. ","",m.group(1)).split(" — ")[0].split(" (")[0].strip()
        meaning = ""
        for j in range(i+1, min(i+25,len(lines))):
            if lines[j].startswith("#"): break
            mm = re.match(r"^- \*\*(.+?):?\*\*:? ?(.*)", lines[j])
            if mm and mm.group(1).rstrip(":") in [k.rstrip(":") for k in MEAN_KEYS] and mm.group(2):
                meaning = re.sub(r"\[\[.*?\]\]","",mm.group(2)).strip().rstrip(".")
                break
            if not mm and lines[j].startswith("- ") and not meaning:
                meaning = re.sub(r"\[\[.*?\]\]","",lines[j][2:]).strip().rstrip(".")
        if len(meaning) > 110: meaning = meaning[:107].rsplit(" ",1)[0] + "…"
        entries.append((name, TYPE.get(num,"term"), meaning, num, m.group(2)))
for n,t,mn,num in EXTRA: entries.append((n,t,mn,num,"CANON"))
seen=set(); uniq=[]
for e in sorted(entries, key=lambda e: norm(e[0]).lower()):
    k = norm(e[0]).lower()
    if k in seen: continue
    seen.add(k); uniq.append(e)
out = ["# 16 — Glossary","","**Purpose:** Every proper name and special term, with the confirmed spelling. Because Hunter dictates by voice, this is the spelling authority. This file is rebuilt from the other files by `tools/glossary.py`.","",
       "## Spelling Rules","- Confirm the spelling of every new name before recording it.","- List common misspellings or speech-to-text mishears so they can be recognized later.","",
       "## Entry Format","**Term** — type (person, place, faction, object, concept) — one-line meaning — file where it lives — _also heard as: (mishears)_",""]
letter=None
for n,t,mn,num,st in uniq:
    L = norm(n)[0].upper()
    if L != letter:
        letter = L; out += ["", f"## {L}"]
    tag = "" if st=="CANON" else f" `[{st}]`"
    out.append(f"- **{n}**{tag} — {t} — {mn or '—'} — {num} — _also heard as: {MISHEARS.get(n,'—')}_")
open(os.path.join(root,"16_glossary.md"),"w").write("\n".join(out)+"\n")
print(len(uniq),"terms")
