$(document).ready(function() {
    // --- jQuery Interactions ---
    // Currency Converter: keyup and change events for dynamic updates
    $('#usd-amount').on('keyup change', function() {
        const usdAmount = parseFloat($(this).val());
        if (isNaN(usdAmount) || usdAmount < 0) {
            $('#inr-result').text('Invalid input');
        } else {
            const exchangeRate = 83.5; // Example exchange rate
            const inrAmount = usdAmount * exchangeRate;
            $('#inr-result').text(inrAmount.toFixed(2));
        }
    });

    // --- Plain JavaScript Interactions ---
    const regForm = document.getElementById('reg-form');
    const progressBar = document.getElementById('registration-progress');
    const formFields = regForm.querySelectorAll('input, select, textarea');

    // Function to update the progress bar based on filled fields
    function updateProgressBar() {
        let filledCount = 0;
        let totalCount = formFields.length;
        
        // Handle special cases
        const preferences = regForm.querySelectorAll('input[name="preferences"]:checked');
        if (preferences.length >= 4) {
            filledCount += 1;
        }

        formFields.forEach(field => {
            if (field.type === 'checkbox' || field.type === 'radio') {
                // Radio and checkbox groups are handled separately
                if (field.name !== 'preferences' && field.checked) {
                    filledCount += 1;
                }
            } else if (field.value) {
                filledCount += 1;
            }
        });
        
        // Normalize filled count for progress bar
        let progress = (filledCount / (totalCount - 3)) * 100; // -3 for radio group, pref checkboxes, and photo upload
        if (preferences.length >= 4) {
             progress += (1 / (totalCount - 3)) * 100;
        }
        
        progressBar.value = progress;
    }

    // Attach event listeners to all form fields
    formFields.forEach(field => {
        field.addEventListener('input', updateProgressBar);
        field.addEventListener('change', updateProgressBar);
    });
    
    // BMI Calculator (Plain JavaScript)
    document.getElementById('calc-bmi-btn').onclick = function() {
        const weight = parseFloat(document.getElementById('bmi-weight').value);
        const heightCm = parseFloat(document.getElementById('bmi-height').value);
        const bmiResultElement = document.getElementById('bmi-result');

        if (isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
            bmiResultElement.textContent = "Please enter valid weight and height.";
            return;
        }

        const heightM = heightCm / 100;
        const bmi = weight / (heightM * heightM);
        let status = '';

        if (bmi < 18.5) {
            status = 'Underweight';
        } else if (bmi >= 18.5 && bmi < 24.9) {
            status = 'Normal weight';
        } else if (bmi >= 25 && bmi < 29.9) {
            status = 'Overweight';
        } else {
            status = 'Obese';
        }

        bmiResultElement.textContent = `Your BMI is ${bmi.toFixed(2)}. Status: ${status}`;
    };
});
