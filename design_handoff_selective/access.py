"""Review-only wording pass. Apply before any experiments and equally across arms."""
def qualify(html):
    edits = [
        ('Five minutes. Free to start.', 'Learn on iPhone or in your browser.'),
        ('Free to start.', 'Available on iPhone and web.'),
        ('Free to start', 'iPhone and web'),
        (' &mdash; start today, free.', '.'),
        ('Start free. <span class="gold-accent">Go Pro to go faster.', 'Choose a plan. <span class="gold-accent">Learn at your pace.'),
        ('<h3>Free</h3>', '<h3>Iro for iPhone</h3>'),
        ('<div class="plan-big">A lesson a day</div>', '<div class="plan-big">Daily learning</div>'),
        ('A full lesson every day', 'Short, interactive lessons'),
        ('Free with optional Pro upgrade', 'Free to download. Lessons may require Pro.'),
        ('Yes. On iPhone, you can use Iro for free with a battery that gives you a full lesson every day and recharges overnight, plus extra charges from the Daily Challenge, inviting a friend, or gems.',
         'Iro is free to download on iPhone. Access to lessons and tools depends on your account and platform.'),
        ('All 34 paths and 23 exercise types are free, and so are your avatar and its gear, the feed, friends, the weekly league, weekly AI news, streaks, XP and ranks.',
         'The app includes 34 learning paths, your avatar and gear, a weekly league, AI news, streaks, XP and ranks.'),
        ('<div class="plan-big">7 days free</div>', '<div class="plan-big">More practice</div>'),
        ('Try 7 days free', 'See Iro Pro'),
        ('after a 7-day free trial', 'billed annually'),
        ('In the web app, your first lesson is free; going further there can need Pro, and prices can differ.',
         'Web prices may differ. Lessons and tools may require Pro or an eligible trial from the start. Check your offer before subscribing.'),
        ('You can also start in your browser at app.tryiro.com, where your first lesson is free. To keep going there you may need Iro Pro: the daily free lesson is part of the iPhone app, and the price of Pro can differ on the web.',
         'You can explore Iro at app.tryiro.com. Web lessons and tools may require Pro or an eligible trial from the start. Prices can vary by platform.'),
        ('You can start with a 7-day free trial and upgrade only if you want the unlimited experience.',
         'Check the offer in Iro for trial eligibility, price and renewal terms.'),
        ('and start your first lesson right away in your browser, no install needed.',
         'to explore Iro in a browser. Lessons may require Pro or an eligible trial.'),
        ('Includes a 7-day free trial.', 'Trial eligibility depends on the offer.'),
        ('Pro Annual with 7-day free trial', 'Pro Annual'),
        ('Earned free by finishing a path; claim it with your name on Pro', 'Claim it with your name on Pro'),
    ]
    for old, new in edits:
        if old not in html:
            raise ValueError(f'Check the current access policy and wording for {old}')
        html = html.replace(old, new)
    return html
