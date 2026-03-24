// Sample Review Data
const reviews = [
    { user: "John", platform: "Amazon", text: "Great product!", sentiment: "Positive" },
    { user: "Sara", platform: "Flipkart", text: "Not good quality", sentiment: "Negative" },
    { user: "Mike", platform: "Amazon", text: "Loved it!", sentiment: "Positive" },
    { user: "Anu", platform: "Meesho", text: "Average", sentiment: "Negative" },
];

// Populate Table
const table = document.getElementById("reviewTable");

reviews.forEach(review => {
    const row = `
        <tr>
            <td>${review.user}</td>
            <td>${review.platform}</td>
            <td>${review.text}</td>
            <td class="${review.sentiment === 'Positive' ? 'positive-text' : 'negative-text'}">
                ${review.sentiment}
            </td>
        </tr>
    `;
    table.innerHTML += row;
});

// Chart
const ctx = document.getElementById('reviewChart').getContext('2d');

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Amazon', 'Flipkart', 'Meesho'],
        datasets: [{
            label: 'Reviews Count',
            data: [500, 400, 300],
            backgroundColor: ['#4A90E2', '#50E3C2', '#F5A623']
        }]
    }
});