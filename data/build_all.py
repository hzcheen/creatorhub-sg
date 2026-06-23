import os, json

OUTPUT = '/app/workspace/7641045078568584758/1/1/2/sg-tiktok-hub/data/handbook.ts'

def esc(s):
    return s.replace('\\', '\\\\').replace("'", "\\'")

articles_data = []  # Will hold dicts for each article
# Each article dict: id, slug, title, excerpt, contentGoal, contentType, niche, creatorLevel, funnelStage, readTime, sections[]
# Each section: heading, body, tips (optional)
