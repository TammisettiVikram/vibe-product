from .models import Item

ITEMS = [
    Item(id=1, name="ChatGPT", description="AI assistant for conversations", category="AI", tag="productivity"),
    Item(id=2, name="Notion", description="All-in-one workspace", category="Productivity", tag="notes"),
    Item(id=3, name="Figma", description="Collaborative design tool", category="Design", tag="ui"),
    Item(id=4, name="Stripe", description="Payments infrastructure", category="Finance", tag="payments"),
    Item(id=5, name="Vercel", description="Frontend deployment platform", category="DevOps", tag="hosting"),
    Item(id=6, name="Supabase", description="Open source Firebase alternative", category="Backend", tag="database"),
]
