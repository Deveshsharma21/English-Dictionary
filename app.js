const input = document.querySelector('#search');
const ans = document.querySelector('#info')
const container = document.querySelector('.meaning1');
const title = document.querySelector('#title');
const meaning = document.querySelector('#meaning');
const synms = document.querySelector('#synonym');
const audio = document.querySelector('#audio');
const syn = document.querySelector('#syn');
async function fetchApi(word) {
    //console.log(word);

    try {

        ans.style.display = 'inline-flex';
        container.style.display = 'none';
        syn.style.display = 'block';

        ans.innerText = `searching the meaning of "${word}"`;

        const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
        const result = await fetch(url).then((res) => res.json());
        //console.log(result);

        ans.style.display = 'none';
        container.style.display = 'block';

        if (result.title) {
            container.style.display = 'block';
            title.innerText = word;
            meaning.innerText = 'N/A';
            synms.innerText = "N/A";
            audio.style.display = 'none'
        } else {
            ans.style.display = 'none';
            container.style.display = 'block';
            audio.style.display = 'inline-flex';

            title.innerText = result[0].word;
            meaning.innerText = result[0].meanings[0].definitions[0].definition;

            audio.src = result[0].phonetics[0].audio;
        }

        let synonyms = result[0].meanings[0].synonyms;
        if (synonyms && synonyms.length > 0) {
            //synms.style.display = 'block';
            synms.innerText = result[0].meanings[0].synonyms.slice(0,5);
        } else {
            syn.style.display = 'none';
           // synms.innerText = "No synonyms available";
        }

    } catch (error) {
         ans.innerText = `An error happened, please try again!`;
    }

};

input.addEventListener('keyup', (e) => {
    if (e.target.value && e.key == 'Enter') {
        fetchApi(e.target.value);
    }
})