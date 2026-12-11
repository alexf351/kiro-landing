"""Review-only wording pass. Apply before any experiments and equally across arms."""
def qualify(html):
    edits = [
        ('Free to start', 'Free on iPhone'),
        (' &mdash; start today, free.', '.'),
        ('Start free. <span class="gold-accent">Go Pro to go faster.', 'Choose a plan. <span class="gold-accent">Learn at your pace.'),
        ('<h3>Free</h3>', '<h3>Free on iPhone</h3>'),
        ('<div class="plan-big">7 days free</div>', '<div class="plan-big">More practice</div>'),
        ('Try 7 days free', 'See Iro Pro'),
        ('after a 7-day free trial', 'on the annual plan'),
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
