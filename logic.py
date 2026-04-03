import random
from data import titles, taglines, colors, layouts, topic_categories, category_titles


def detect_category(topic):
    topic = topic.lower()

    for category, keywords in topic_categories.items():
        for word in keywords:
            if word in topic:
                return category

    return "general"


def generate_poster(topic, tone, audience):
    topic_lower = topic.lower()

    # Normalize topic (fix bad phrasing)
    clean_topic = topic_lower
    clean_topic = clean_topic.replace("usage of", "use of")
    clean_topic = clean_topic.replace("papers", "paper")

    # Shorten long topics properly
    short_topic = topic.title()

    # Add line break for better poster feel
    if len(short_topic.split()) > 4:
        short_topic = short_topic.replace(" ", "\n", 2)
    # Title generation
    if topic_lower in titles:
        title = random.choice(titles[topic_lower])
    else:
        category = detect_category(topic)
        base_title = random.choice(category_titles[category])
        title = f"{base_title}: {short_topic}"

    # Tagline, Colors, Layout
    tagline = random.choice(taglines[tone])
    selected_colors = random.sample(colors[tone], 2)
    color_scheme = ", ".join(selected_colors)
    layout = random.choice(layouts)

    # Visual logic (fix grammar for action topics)
    if clean_topic.startswith(("reduce", "stop", "avoid", "use", "save")):
        visual = f"A realistic scene showing people trying to {clean_topic}, highlighting its impact on {audience.lower()}"
    else:
        visual = f"An impactful scene illustrating the effects of {clean_topic} on {audience.lower()}"

    return {
        "title": title,
        "tagline": tagline,
        "colors": color_scheme,
        "layout": layout,
        "visual": visual
    }
