// Symptom checker functionality
document.getElementById('check-symptoms').addEventListener('click', function() {
    const fever = document.getElementById('fever').checked;
    const chills = document.getElementById('chills').checked;
    const headaches = document.getElementById('headaches').checked;
    const nausea = document.getElementById('nausea').checked;
    
    const resultDiv = document.getElementById('result');
    resultDiv.style.display = 'block';
    
    // Count symptoms
    const symptomCount = [fever, chills, headaches, nausea].filter(Boolean).length;
    
    if (symptomCount >= 2) {
        resultDiv.className = 'result-box high-risk';
        resultDiv.innerHTML = `
            <h3>High Risk of Malaria</h3>
            <p>Based on your symptoms, you may have malaria. Please seek medical attention immediately.</p>
            <p>Nearest facility: City General Hospital</p>
            <button class="directions-btn">Get Directions</button>
        `;
    } else {
        resultDiv.className = 'result-box low-risk';
        resultDiv.innerHTML = `
            <h3>Low Risk of Malaria</h3>
            <p>Your symptoms suggest low risk of malaria. Monitor your symptoms and seek medical advice if they worsen.</p>
        `;
    }
});

// Medication reminder functionality
document.getElementById('set-reminder').addEventListener('click', function() {
    const medication = document.getElementById('medication').value;
    const time = document.getElementById('time').value;
    
    if (medication && time) {
        const reminderList = document.getElementById('reminder-list');
        const reminderItem = document.createElement('div');
        reminderItem.className = 'reminder-item';
        reminderItem.innerHTML = `
            <p><strong>${medication}</strong> at ${time}</p>
            <button class="delete-btn">Delete</button>
        `;
        
        reminderList.appendChild(reminderItem);
        
        // Clear form
        document.getElementById('medication').value = '';
        document.getElementById('time').value = '';
        
        // Add delete functionality
        reminderItem.querySelector('.delete-btn').addEventListener('click', function() {
            reminderItem.remove();
        });
    }
});

// Directions button functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('directions-btn')) {
        alert('Directions feature would open map application here');
    }
});