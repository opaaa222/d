   const characters = [
            "Luffy", "Zoro", "Nami", "Usopp", "Sanji", 
            "Chopper", "Robin", "Franky", "Brook", "Jinbe",
            "Shanks", "Buggy", "Law", "Kid", "Blackbeard", 
            "Whitebeard", "Ace", "Sabo", "Hancock", "Mihawk",
            "Crocodile", "Doflamingo", "Kaido", "Big Mom", "Smoker"
        ];

        let guessedCharacters = [];
        const scoreElement = document.getElementById('score');
        const totalElement = document.getElementById('total');
        const gridElement = document.getElementById('grid');
        const inputBox = document.getElementById('input-box');

        // ჯამური რაოდენობის ასახვა
        totalElement.innerText = characters.length;

        // ეკრანზე ბლოკების დახატვა
        characters.forEach(char => {
            const div = document.createElement('div');
            div.classList.add('character-card');
            div.id = `card-${char.toLowerCase()}`;
            div.innerText = char;
            gridElement.appendChild(div);
        });

        // კლავიატურაზე აკრეფის მოსმენა (Event Listener)
        inputBox.addEventListener('input', (e) => {
            const typedName = e.target.value.trim().toLowerCase();

            // ვამოწმებთ თუ ემთხვევა რომელიმე პერსონაჟს და თუ უკვე არ გვაქვს გამოცნობილი
            const matchedChar = characters.find(char => char.toLowerCase() === typedName);

            if (matchedChar && !guessedCharacters.includes(matchedChar.toLowerCase())) {
                // ვამატებთ გამოცნობილების სიაში
                guessedCharacters.push(matchedChar.toLowerCase());
                
                // ვცვლით ვიზუალს
                const card = document.getElementById(`card-${matchedChar.toLowerCase()}`);
                card.classList.add('found');
                
                // ვზრდით ქულას
                scoreElement.innerText = guessedCharacters.length;
                
                // ვასუფთავებთ შეყვანის ველს
                inputBox.value = '';

                // გამარჯვების შემოწმება
                if (guessedCharacters.length === characters.length) {
                    setTimeout(() => alert("გილოცავ! შენ ყველა პერსონაჟი გამოიცანი! 🏴‍☠️"), 300);
                }
            }
        });