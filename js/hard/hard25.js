let correctSum = 0;

        function generateNumbers() {
            const numberArray = [];

            for (let i = 0; i < 12; i++) {
                const num = Math.floor(Math.random() * 11); // 0–10
                numberArray.push(num);
            }

            correctSum = 0;

            numberArray.forEach((num, index) => {
                const outputElement = document.getElementById(`number${index + 1}`);
                if (!outputElement) return;

                if (num === 0) {
                    outputElement.style.display = "none";
                } else {
                    outputElement.style.display = "flex";
                    outputElement.textContent = num;
                }

                if (index === 0) correctSum += num * 875;
                else if (index >= 1 && index <= 4) correctSum += num * 425;
                else if (index >= 5 && index <= 8) correctSum += num * 200;
                else if (index === 9) correctSum += num * 275;
                else if (index >= 10) correctSum += num * 125;

            });


            document.getElementById("userAnswer").value = "";
            document.getElementById("result").textContent = "შეიყვანე პასუხი ზემოთ";
        }

        function checkAnswer() {
            const userAnswer = parseInt(document.getElementById("userAnswer").value, 10);
            const resultElement = document.getElementById("result");

            if (userAnswer === correctSum) {
                resultElement.textContent = "სწორია! 🎉🎉🎉";
                setTimeout(generateNumbers, 1500);
            } else {
                resultElement.textContent = "კიდევ სცადე...";
            }
        }


        generateNumbers();