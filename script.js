 const quotes = [
      "Believe in yourself!",
      "You can do hard things.",
      "Keep going, you're improving.",
      "Small steps lead to big results.",
      "Do something today your future self will thank you for."
    ];

    const goals = [
      "Study for 20 minutes.",
      "Walk for 5 minutes.",
      "Clean your desk.",
      "Drink a glass of water.",
      "Read 2 pages of a book."
    ];

    function boost() {
      let q = quotes[Math.floor(Math.random() * quotes.length)];
      document.getElementById('text').innerText = q;
      increaseCount();
    }

    function goal() {
      let g = goals[Math.floor(Math.random() * goals.length)];
      document.getElementById('text').innerText = g;
    }

    function toggleMode() {
      document.body.classList.toggle('dark');
    }

    function increaseCount() {
      let c = localStorage.getItem('boostCount') || 0;
      c++;
      localStorage.setItem('boostCount', c);
      document.getElementById('count').innerText = c;
    }

    window.onload = () => {
      document.getElementById('count').innerText = localStorage.getItem('boostCount') || 0;
    }
  