document.addEventListener("DOMContentLoaded", function () {

    // What it does: Selects the <ul> element inside the element with the id="movie-list".
// Why it's needed: This is where the movie list is displayed. The code will manipulate this list by adding or removing <li> elements.
    const list = document.querySelector("#movie-list ul")
    const forms = document.forms

    // delete movies
    list.addEventListener("click", function (e) {
        // What it does: Adds a click event listener to the list (<ul> element).
{/* Why it's needed: This listens for clicks on any child element of the list, such as the delete button. */}
        if (e.target.className == 'delete') {
            const li = e.target.parentElement;
            li.parentNode.removeChild(li);
        }
    })

    // edit movie
    list.addEventListener("click", function (e) {
        if (e.target.className == 'edit') {
            const li = e.target.parentElement;
            const movieName = li.querySelector('.name');
            const input = document.createElement('input');
            input.type = 'text';
            input.value = movieName.textContent;
            input.classList.add('edit-input');
            li.replaceChild(input, movieName);
            e.target.textContent = 'Save';
            e.target.classList.add('save');
            e.target.classList.remove('edit');
            input.focus();
        } else if (e.target.classList.contains('save')) {
            const li = e.target.parentElement;
            const input = li.querySelector('.edit-input');
            const newName = input.value.trim();

            if (newName == '') {
                alert('Movie name cannot be empty!');
                input.focus();
                return;
            }

            const movieName = document.createElement('span');
            movieName.classList.add('name');
            movieName.textContent = newName;
            li.replaceChild(movieName, input);
            e.target.textContent = 'update/edit';
            e.target.classList.add('edit');
            e.target.classList.remove('save');
        }
    });

    //add movie
    const addMovieForm = forms['add-movie']
    addMovieForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // create elements
        const value = addMovieForm.querySelector('input[type="text"]').value;

        // check if the input is empty
        if (!value) {
            alert("Please enter a movie name!");
            return;
        }


        const li = document.createElement('li');
        const movieName = document.createElement('span')
        const deleteBtn = document.createElement('span')

        // adding content
        movieName.textContent = value;
        deleteBtn.textContent = 'Delete';
        
        //updating content
        

        // adding classes
        movieName.classList.add('name');
        deleteBtn.classList.add('delete');

        // append to DOM
        li.appendChild(movieName);
        li.appendChild(deleteBtn);
        list.appendChild(li);
        // reset the form
        addMovieForm.reset();
    })

})