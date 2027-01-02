#!/usr/bin/env python3
"""Generate the repository's STILL / SOLA product diagrams and animated overview."""
from __future__ import annotations
from html import escape
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "assets"
OUT.mkdir(parents=True, exist_ok=True)
P = {
    "ink":"#17211B","paper":"#F1EFE6","surface":"#FBFAF5","muted":"#E8E7DC",
    "citron":"#D9FB62","coral":"#E47A5F","moss":"#A8B2A4","secondary":"#58635A",
    "deep":"#0E1510","deep2":"#223129","line":"#D9DED3","white":"#FFFFFF",
}

def txt(x,y,value,size=18,fill=None,weight=400,spacing=0,anchor="start"):
    return (f'<text x="{x}" y="{y}" font-family="Lato,Arial,sans-serif" '
            f'font-size="{size}" font-weight="{weight}" fill="{fill or P["ink"]}" '
            f'letter-spacing="{spacing}" text-anchor="{anchor}">{escape(value)}</text>')

def rect(x,y,w,h,fill,stroke=None,radius=18,stroke_width=2):
    stroke=stroke or fill
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" '
            f'fill="{fill}" stroke="{stroke}" stroke-width="{stroke_width}"/>')

def line(x1,y1,x2,y2,color=None,width=3,arrow=False):
    marker=' marker-end="url(#arrow)"' if arrow else ""
    return (f'<path d="M{x1} {y1} L{x2} {y2}" fill="none" stroke="{color or P["moss"]}" '
            f'stroke-width="{width}" stroke-linecap="round"{marker}/>')

def shell(title,eyebrow,subtitle,body,height=900):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="{height}" viewBox="0 0 1440 {height}" role="img" aria-labelledby="title desc">
<title id="title">{escape(title)}</title><desc id="desc">{escape(subtitle)}</desc>
<defs>
 <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{P['paper']}"/><stop offset="1" stop-color="#E8EADF"/></linearGradient>
 <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="{P['secondary']}"/></marker>
 <filter id="shadow" x="-10%" y="-10%" width="120%" height="135%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="{P['ink']}" flood-opacity=".08"/></filter>
</defs>
<rect width="1440" height="{height}" fill="url(#paper)"/><rect width="1440" height="10" fill="{P['citron']}"/>
{txt(64,66,eyebrow.upper(),14,P['secondary'],700,2)}
{txt(64,119,title,32,P['ink'],700)}
{txt(64,155,subtitle,17,P['secondary'])}
{body}</svg>'''

def write(name,content):
    (OUT/name).write_text(content,encoding="utf-8")

def product_map():
    b=[]
    cards=[
      (64,P['surface'],P['citron'],"01  GUEST EXPERIENCE","Discover and reserve",["17 guest-facing page routes","Room discovery and detail","Reservation and account journeys","Booking history, voucher and invoice","Guest conversation and enquiries"]),
      (510,P['deep2'],P['coral'],"02  PROPERTY OPERATIONS","Coordinate the stay",["22 protected admin workspaces","Bookings and cancellation review","Rooms and housekeeping","Enquiries, reviews and messages","Recorded ledger, audit and reports"]),
      (956,P['surface'],P['moss'],"03  ENGINEERING FOUNDATIONS","Protect the workflow",["Next.js 16 / React 19 / TypeScript","44 same-origin API route files","15 MongoDB / Mongoose models","Server-side price and ownership rules","Consent-gated analytics and PWA"]),
    ]
    for x,fill,accent,label,title,bullets in cards:
        b.append(rect(x,220,420,420,fill,P['line'] if fill==P['surface'] else fill,24))
        b.append(rect(x,220,420,9,accent,accent,4,0))
        fg=P['paper'] if fill==P['deep2'] else P['ink']
        sub=P['moss'] if fill==P['deep2'] else P['secondary']
        b.extend([txt(x+28,270,label,13,accent if fill==P['deep2'] else sub,700,1),txt(x+28,322,title,24,fg,700)])
        for i,item in enumerate(bullets):
            yy=382+i*47
            b.append(f'<circle cx="{x+34}" cy="{yy-6}" r="5" fill="{accent}"/>')
            b.append(txt(x+54,yy,item,15,fg))
    b += [rect(64,690,1308,120,P['ink'],P['ink'],18),
          txt(94,735,"ONE PROPERTY PER INSTALLATION",13,P['citron'],700,2),
          txt(94,778,"No tenant provisioning  ·  no payment gateway  ·  sample property data must be verified",18,P['paper'],500)]
    return shell("One property. One connected operating model.","PRODUCT MAP / ZAIN'S SERENITY","A complete guest journey and a protected property workspace, supported by one application.","".join(b))

def architecture():
    b=[]
    b += [rect(64,210,610,100,P['surface'],P['line']),rect(766,210,610,100,P['deep2'],P['deep2']),
          rect(64,210,8,100,P['citron'],P['citron'],4,0),rect(766,210,8,100,P['citron'],P['citron'],4,0),
          txt(98,252,"Guest experience",22,P['ink'],700),txt(98,282,"Public routes · guest accounts · bookings · documents",14,P['secondary']),
          txt(800,252,"Protected admin workspace",22,P['paper'],700),txt(800,282,"Bookings · rooms · housekeeping · reporting",14,P['moss']),
          line(370,310,370,350),line(1070,310,1070,350),line(370,350,1070,350),line(720,350,720,380,arrow=True),
          rect(64,385,1312,104,"#E8EDE2","#C7D1C3",18),txt(96,428,"APPLICATION / PRESENTATION",13,P['secondary'],700,1),
          txt(96,465,"Next.js App Router  ·  React 19  ·  TypeScript  ·  Tailwind CSS 4",23,P['ink'],700),
          line(720,489,720,526,arrow=True),rect(64,532,1312,112,P['ink'],P['ink'],18),
          txt(96,573,"HTTP / AUTHORIZATION BOUNDARY",13,P['citron'],700,1),
          txt(96,610,"Session  ·  admin role  ·  booking ownership  ·  validation  ·  private DTOs",21,P['paper'],700),
          txt(96,632,"Client navigation is never the authorization boundary.",14,"#B4C0B5"),
          line(720,644,720,674),line(384,674,1056,674),line(384,674,384,698,arrow=True),line(1056,674,1056,698,arrow=True),
          rect(64,705,640,120,P['surface'],P['line']),rect(736,705,640,120,P['deep2'],P['deep2']),
          txt(94,746,"DOMAIN SERVICES",13,P['secondary'],700,1),txt(94,783,"Pricing · availability · local time · idempotency",17,P['ink'],700),
          txt(94,809,"Email tracking · analytics filters · invoice PDFs",15,P['secondary']),
          txt(766,746,"PERSISTENCE & CONFIGURED SERVICES",13,P['citron'],700,1),
          txt(766,783,"MongoDB / Mongoose · 15 domain models",18,P['paper'],700),
          txt(766,809,"SMTP · Cloudinary · optional OAuth / consent-gated GA4",14,P['moss'])]
    return shell("A single application with server-owned rules.","ENGINEERING VIEW / SYSTEM ARCHITECTURE","Presentation, HTTP routes, domain helpers and MongoDB remain inside one Next.js Node.js deployment.","".join(b))

def lifecycle():
    b=[]
    steps=[("01","Guest request","Room · dates · guests"),("02","Validate","Dates · capacity · rules"),("03","Room lease","Atomic per-room lock"),("04","Check & price","Overlap · server total"),("05","Persist","Booking price snapshot")]
    xs=[64,334,604,874,1144]
    for i,(num,title,sub) in enumerate(steps):
        x=xs[i]; fill=P['deep2'] if i==4 else P['surface']; fg=P['paper'] if i==4 else P['ink']
        b += [rect(x,220,232,150,fill,P['line'] if i!=4 else P['deep2'],18),
              txt(x+22,255,num,13,P['citron'] if i==4 else P['secondary'],700,1),
              txt(x+22,303,title,19,fg,700),txt(x+22,337,sub,13,P['moss'] if i==4 else P['secondary'])]
        if i<4: b.append(line(x+232,295,x+263,295,P['secondary'],3,True))
    b.append(txt(64,432,"STAFF-MANAGED RESERVATION STATE",13,P['secondary'],700,2))
    states=[("Pending",64),("Confirmed",330),("Checked in",596),("Checked out",862),("Housekeeping",1128)]
    for i,(label,x) in enumerate(states):
        fill=P['deep2'] if i in (3,4) else P['surface']; fg=P['paper'] if i in (3,4) else P['ink']
        b += [rect(x,465,230,88,fill,P['line'] if i not in (3,4) else fill,14),txt(x+18,518,label,18,fg,700)]
        if i<4: b.append(line(x+230,509,x+263,509,P['secondary'],3,True))
    b += [rect(64,620,620,150,"#F6E9E3","#E8C7BA",18),txt(92,662,"CANCELLATION IS A SEPARATE PATH",13,P['coral'],700,1),
          txt(92,706,"A request and its review do not issue a refund.",18,P['ink'],700),txt(92,738,"Approval changes the booking record only.",15,P['secondary']),
          rect(716,620,660,150,P['surface'],P['line'],18),txt(744,662,"FINANCIAL BOUNDARY",13,P['secondary'],700,1),
          txt(744,706,"The ledger records external/offline activity.",18,P['ink'],700),
          txt(744,738,"No processor charge, settlement or transfer is performed.",15,P['secondary'])]
    return shell("A reservation is a server-owned workflow.","RESERVATION INTEGRITY / LIFECYCLE","The browser requests a stay; the server validates inventory, calculates price and records the stay lifecycle.","".join(b))

def analytics():
    b=[]
    steps=[("01","Consent","Visitor accepts analytics"),("02","Browser IDs","Pseudonymous visitor + tab"),("03","Event client","Allow-listed event payload"),("04","Event API","Consent / path / payload"),("05","MongoDB","Event record + TTL")]
    xs=[64,334,604,874,1144]
    for i,(num,title,sub) in enumerate(steps):
        x=xs[i]; dark=i==3
        b += [rect(x,220,232,150,P['deep2'] if dark else P['surface'],P['deep2'] if dark else P['line'],18),
              txt(x+22,255,num,13,P['citron'] if dark else P['secondary'],700,1),
              txt(x+22,303,title,19,P['paper'] if dark else P['ink'],700),
              txt(x+22,337,sub,13,P['moss'] if dark else P['secondary'])]
        if i<4: b.append(line(x+232,295,x+263,295,P['secondary'],3,True))
    b += [rect(64,455,620,190,"#E8EDE2","#C7D1C3",18),txt(92,498,"COLLECTED WITH CONTROLS",13,P['secondary'],700,1),
          txt(92,543,"Public page + selected business events",19,P['ink'],700),
          txt(92,582,"Pseudonymous IDs · normalized paths · safe device hints",15,P['secondary']),
          txt(92,618,"365-day expiry policy; TTL cleanup is asynchronous.",14,P['secondary']),
          rect(716,455,660,190,P['deep2'],P['deep2'],18),txt(744,498,"NOT STORED IN EVENT DOCUMENTS",13,P['citron'],700,1),
          txt(744,543,"No raw IP, contact details or message bodies",18,P['paper'],700),
          txt(744,582,"No private /admin or /api paths",15,P['moss']),
          txt(744,618,"No query strings or account identity graph",15,P['moss']),
          txt(64,730,"ADMIN INSIGHT",13,P['secondary'],700,2),
          txt(64,778,"Analytics  ·  Visitors  ·  Reports  /  aggregate summaries, not a guest CRM",20,P['ink'],700)]
    return shell("Consent first. Filtering before persistence.","PRIVACY MODEL / FIRST-PARTY ANALYTICS","Optional analytics is deliberately separate from authentication, bookings and property operations.","".join(b))

def model_map():
    b=[]
    groups=[
      (64,220,620,225,"IDENTITY & PROPERTY",["User","PropertySettings","Room"],P['citron'],P['surface'],P['ink']),
      (756,220,620,225,"RESERVATIONS & GUEST SERVICE",["Booking","BookingMessage","PaymentLedger"],P['coral'],P['deep2'],P['paper']),
      (64,500,620,225,"PROPERTY OPERATIONS & COMMUNICATION",["HousekeepingTask","Enquiry","Review","GalleryImage","NewsletterSubscriber","EmailLog"],P['moss'],P['surface'],P['ink']),
      (756,500,620,225,"INSIGHT & CONTROL",["AnalyticsEvent","AdminAuditLog","RateLimitCounter"],P['citron'],P['surface'],P['ink'])]
    for x,y,w,h,label,items,accent,fill,fg in groups:
        b += [rect(x,y,w,h,fill,P['line'] if fill==P['surface'] else fill,18),rect(x,y,w,8,accent,accent,4,0),
              txt(x+26,y+48,label,13,accent if fill==P['deep2'] else P['secondary'],700,1)]
        cols=2 if len(items)>4 else 1
        for i,item in enumerate(items):
            col=i//((len(items)+1)//2) if cols==2 else 0
            row=i%((len(items)+1)//2) if cols==2 else i
            xx=x+28+col*290; yy=y+93+row*39
            b += [rect(xx,yy-24,260,30,P['ink'] if fill==P['deep2'] else P['muted'],P['ink'] if fill==P['deep2'] else P['muted'],8,0),
                  txt(xx+13,yy,item,14,P['paper'] if fill==P['deep2'] else P['ink'],700)]
    b += [txt(64,790,"15 PERSISTENT DOMAIN MODELS",13,P['secondary'],700,2),
          txt(64,828,"Grouped by responsibility; relationships are enforced by route ownership, references and domain workflows.",16,P['secondary'])]
    return shell("Fifteen models. Four operating domains.","PERSISTENCE MAP / MONGOOSE DOMAIN MODEL","The database represents one property's guests, stays, daily operations, communications and audit/measurement records.","".join(b))

def build_gif():
    W,H=1100,620; frames=[]
    stages=[
      ("01 / DISCOVER","Explore a property and room catalogue.","Rooms · amenities · dates · availability"),
      ("02 / RESERVE","Validate the request on the server.","Capacity · room lease · price snapshot"),
      ("03 / OPERATE","Coordinate the stay in the admin workspace.","Bookings · housekeeping · messages · ledger"),
      ("04 / UNDERSTAND","Review consent-based insight and operations.","Analytics · visitors · reports · audit history"),
    ]
    try:
        regular=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",24)
        bold=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",38)
        small=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",17)
        eyebrow=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",16)
    except OSError:
        regular=bold=small=eyebrow=ImageFont.load_default()
    for active,(label,title,detail) in enumerate(stages):
        im=Image.new("RGB",(W,H),P['deep']); d=ImageDraw.Draw(im)
        d.rectangle((0,0,W,10),fill=P['citron'])
        d.text((66,55),"ZAIN'S SERENITY  /  STILL · SOLA",font=eyebrow,fill=P['moss'])
        d.text((66,115),label,font=eyebrow,fill=P['citron'])
        d.text((66,162),title,font=bold,fill=P['paper'])
        d.text((66,223),detail,font=regular,fill="#C8D0C5")
        d.line((110,330,990,330),fill="#455448",width=5)
        for i in range(4):
            x=110+i*293; fill=P['citron'] if i<=active else P['moss']; bx=x-82
            border=P['citron'] if i==active else "#455448"
            d.ellipse((x-13,317,x+13,343),fill=fill)
            d.rounded_rectangle((bx,390,bx+164,500),radius=16,fill=P['deep2'],outline=border,width=3 if i==active else 1)
            d.text((bx+18,420),f"0{i+1}",font=eyebrow,fill=P['citron'] if i==active else P['moss'])
            d.text((bx+18,458),["DISCOVER","RESERVE","OPERATE","INSIGHT"][i],font=eyebrow,fill=P['paper'])
        d.rounded_rectangle((66,540,1034,582),radius=12,fill="#17211B",outline="#455448",width=1)
        d.text((90,551),"SINGLE PROPERTY  ·  GUEST EXPERIENCE  ·  OPERATIONS  ·  INSIGHT",font=small,fill=P['moss'])
        frames.append(im)
    frames[0].save(OUT/"serenity-workflow-overview.gif",save_all=True,append_images=frames[1:],duration=850,loop=0,optimize=True,disposal=2)

def main():
    write("product-at-a-glance.svg",product_map())
    write("system-architecture.svg",architecture())
    write("booking-lifecycle.svg",lifecycle())
    write("analytics-data-flow.svg",analytics())
    write("domain-model-map.svg",model_map())
    build_gif()
    print(f"Generated 5 SVG diagrams and one animated workflow GIF in {OUT}")

if __name__ == "__main__":
    main()
