let apiUrl = 'https://www.omdbapi.com/';
let apiKey = '4b23bc61';

document.querySelector('button').onclick = search;

function search() {
    let searchText = document.querySelector('input').value;
    //?t=Hellsing&apikey=4b23bc61

    fetch(`${apiUrl}?t=${searchText}&apiKey=${apiKey}`)
    .then((Response) => {
    return Response.json();
}).then((data) =>{
    console.log(data);
    data.Response == "True" ? renderFilm(data):alert('Ошибка');
})
}

function renderFilm(film) {
    document.querySelector('main').innerHTML =
    `
            <h1>${film.Title}</h1>
        <div class="desc">
            <table>

                <div class="poster">
                    <img src="${film.Poster}" alt="Poster">
                </div>

                <tr>
                    <td>Year:</td>
                    <td>${film.Year}</td>
                </tr>

                <tr>
                    <td>Rated</td>
                    <td>${film.Rated}</td>
                </tr>

                <tr>
                    <td>Relesed</td>
                    <td>${film.Released}</td>
                </tr>

                <tr>
                    <td>Rentime</td>
                    <td>${film.Runtime}</td>
                </tr>

                <tr>
                    <td>Genre</td>
                    <td>${film.Genre}</td>
                </tr>

                <tr>
                    <td>Director</td>
                    <td>${film.Director}</td>
                </tr>

                <tr>
                    <td>Writer</td>
                    <td>${film.Writer}</td>
                </tr>
                <tr>
                    <td>Actors</td>
                    <td>${film.Actors}</td>
                </tr>
                <tr>
                    <td>Plot</td>
                    <td>${film.Plot}</td>
                </tr>
                <tr>
                    <td>Language</td>
                    <td>${film.Language}</td>
                </tr>
                <tr>
                    <td>Country</td>
                    <td>${film.Country}</td>
                </tr>
                <tr>
                    <td>Awards</td>
                    <td>${film.Awards}</td>
                </tr>

            </table>

        </div>
                    <div class="search">
                <input type="text" placeholder="Input Movie Title">
                <button onclick="search()">Search</button>
            </div>
    
    
    
    `;
}