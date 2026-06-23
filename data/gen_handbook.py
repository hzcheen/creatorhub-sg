import json

def esc(s):
    """Escape string for TypeScript single-quoted string"""
    return s.replace('\\', '\\\\').replace("'", "\\'")

def format_article(a):
    """Format a single article dict as TypeScript object literal"""
    lines = []
    lines.append("  {")
    lines.append(f"    id: '{a['id']}',")
    lines.append(f"    slug: '{a['slug']}',")
    lines.append(f"    title: '{esc(a['title'])}',")
    lines.append(f"    excerpt: '{esc(a['excerpt'])}',")
    lines.append(f"    contentGoal: '{a['contentGoal']}',")
    lines.append(f"    contentType: '{a['contentType']}',")
    lines.append(f"    niche: '{a['niche']}',")
    lines.append(f"    creatorLevel: '{a['creatorLevel']}',")
    lines.append(f"    funnelStage: '{a['funnelStage']}',")
    lines.append(f"    readTime: {a['readTime']},")
    lines.append(f"    sections: [")
    for i, s in enumerate(a['sections']):
        lines.append(f"      {{")
        lines.append(f"        heading: '{esc(s['heading'])}',")
        lines.append(f"        body: '{esc(s['body'])}',")
        if 'tips' in s and s['tips']:
            lines.append(f"        tips: [")
            for t in s['tips']:
                lines.append(f"          '{esc(t)}',")
            lines.append(f"        ],")
        lines.append(f"      }},")
    lines.append(f"    ],")
    lines.append(f"  }},")
    return '\n'.join(lines)

print("Generator script ready. Call build() to generate file.")
