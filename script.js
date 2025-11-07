const quotes = [
       "Believe in yourself!",
"The harder you work for something, the greater you’ll feel when you achieve it.",
"Doubt kills more dreams than failure ever will.",
"Discipline is choosing what you want most over what you want now.",
"A little progress each day adds up to big results.",
"Don’t wish for it. Work for it.",
"Focus on being productive instead of busy.",
"Success is the sum of small efforts repeated day in and day out.",
"Wake up with determination. Go to bed with satisfaction.",
"Don't limit your challenges. Challenge your limits.",
"Failure is not the opposite of success; it’s part of success.",


"You are capable of amazing things.",
"Believe in your infinite potential.",
"Dream it. Wish it. Do it.",
"Work hard in silence; let success make the noise.",
"Difficult roads often lead to beautiful destinations.",
"Don’t be afraid to fail — be afraid not to try.",
"Your future is created by what you do today.",
"You got this.",
"Success starts with self-discipline.",
"Prove them wrong.",
"Great things take time.",
"You are your only competition.",
"Make today count.",
"Be stronger than your excuses.",
"Never stop learning.",
"A winner is a dreamer who never gives up.",
"Don’t quit. You’re already in pain — get a reward from it.",
"Stay positive. Work hard. Make it happen.",
"Your dreams don’t work unless you do.",
"Champions work hard even when no one is watching.",
"Be the best version of yourself.",
"Nothing is impossible when you believe.",
"Courage is one step ahead of fear.",
"Success begins at the end of your comfort zone.",
"You don’t need to see the whole staircase, just take the first step.",
"A goal without a plan is just a wish.",
"Winners never quit and quitters never win.",
"Do it now — sometimes later becomes never.",
"Your mindset determines your success.",
"One day or day one — you decide.",
"Dare to be different.",
"Rise above the storm and you’ll find the sunshine.",
"Your vibe attracts your tribe.",
"Be brave enough to start.",
"Be patient. Good things take time.",
"Don’t stop until you’re proud.",
"Believe in the power of yet.",
"Doubt is the enemy of success.",
"Every accomplishment starts with the decision to try.",
"Consistency is more important than perfection.",
"One small positive thought can change your whole day.",
"The secret of getting ahead is getting started.",
"Turn your can'ts into cans.",
"Make yourself proud.",
"Rise. Grind. Repeat.",
"Everything you want is on the other side of fear.",
"Success is built one step at a time.",
"No pressure, no diamonds.",
"Act like the person you want to become.",
"Be unstoppable.",
"Don’t fear failure — fear regret.",
"Your actions define your success.",
"Never stop believing.",
"Energy flows where attention goes.",
"Small progress is still progress.",
"Stay hungry. Stay focused.",
"Don’t compare yourself to others; compare yourself to who you were yesterday.",
"Today is your chance to become better.",
"Push harder than yesterday if you want a different tomorrow.",
"Success comes to those who work for it.",
"Every step forward counts.",
"You were born to win.",
"The only way to fail is to quit.",
"Think big. Start small.",
"Never stop chasing your dreams."
];



// Make shuffled copies so each quote appears once before repeating
let quoteCycle = [...quotes];
function getNextQuote() {
  if (quoteCycle.length === 0) quoteCycle = [...quotes];
  const index = Math.floor(Math.random() * quoteCycle.length);
  return quoteCycle.splice(index, 1)[0];
}

const goals = [
      "Study for 20 minutes.",
"Walk for 5 minutes.",
"Clean your desk.",
"Drink a glass of water.",
"Read 2 pages of a book.",
"Review one school subject.",
"Rewrite your notes neatly.",
"Organize your backpack.",
"Stretch for 2 minutes.",
"Practice typing for 5 minutes.",
"Clean your phone screen.",
"Do 10 jumping jacks.",
"Take a 5-minute break.",
"Review yesterday’s homework.",
"Write down 3 goals for today.",
"Drink another glass of water.",
"Deep breathe for 30 seconds.",
"Clean one drawer.",
"Delete 5 unnecessary files.",
"Organize your desktop icons.",
"Write one positive thought.",
"Plan tomorrow’s tasks.",
"Do a quick stretch.",
"Study vocabulary for 5 minutes.",
"Practice math for 10 minutes.",
"Watch one educational video.",
"Review your goals.",
"Clean your keyboard.",
"Stand up and walk for 2 minutes.",
"Review one paragraph.",
"Listen to calming music for 3 minutes.",
"Organize a folder.",
"Update your to-do list.",
"Rewrite one messy note.",
"Practice handwriting.",
"Check your schedule.",
"Fix your posture.",
"Do 5 pushups.",
"Meditate for 1 minute.",
"Review flashcards.",
"Clean your workspace surface.",
"Plan a study break.",
"Organize your pens.",
"Sort your notebooks.",
"Set a 10-minute timer and focus.",
"Clean your phone case."
];

// Make shuffled copies so each goal appears once before repeating
let goalCycle = [...goals];
function getNextGoal() {
  if (goalCycle.length === 0) goalCycle = [...goals];
  const index = Math.floor(Math.random() * goalCycle.length);
  return goalCycle.splice(index, 1)[0];
}

function boost() {
  const q = getNextQuote();
  document.getElementById('text').innerText = q;
  increaseCount();
}

function goal() {
  const g = getNextGoal();
  document.getElementById('text').innerText = g;
}

function toggleMode() {
  document.body.classList.toggle('dark');
}

function increaseCount() {
  let c = parseInt(localStorage.getItem('boostCount')) || 0;
  c++;
  localStorage.setItem('boostCount', c);
  document.getElementById('count').innerText = c;
}

window.onload = () => {
  document.getElementById('count').innerText = localStorage.getItem('boostCount') || 0;
};
function toggleMode() {
document.body.classList.toggle('dark');
const icon = document.getElementById('modeIcon');
if (document.body.classList.contains('dark')) {
icon.classList.remove('fa-moon');
icon.classList.add('fa-sun');
} else {
icon.classList.remove('fa-sun');
icon.classList.add('fa-moon');
}
}