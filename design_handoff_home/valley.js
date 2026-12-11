const choices = document.querySelectorAll('.lesson button')
const feedback = [
  'The meeting lead might not own this task. Look for the option that keeps the gap visible.',
  'Exactly. “Unassigned” tells the team what to confirm before anyone sends the proposal.',
  'The owner could have changed. Stick to what this meeting’s notes actually say.',
]
choices.forEach(
  (item, i) =>
    (item.onclick = () => {
      choices.forEach((el) => el.setAttribute('aria-pressed', el === item))
      $('.coach img').src = '../assets/iro/bronze-' + (i === 1 ? 'cheer' : 'rest') + '.webp'
      $('.lesson [role=status]').textContent = feedback[i]
    }),
)
