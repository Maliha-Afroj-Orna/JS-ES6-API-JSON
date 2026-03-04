const loadPost = () => {
    const url = "https://jsonplaceholder.typicode.com/posts";
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            // console.log(data);
            displayPosts(data);
        })
}

// const displayPosts = (posts) => {
    // 1. get the container
//     const postContainer = document.getElementById('post-container');
//     postContainer.innerHTML = "";

    // forEach loop
//     posts.forEach((post) => {
        // 2. create HTML element
//         const li = document.createElement('li');

        // 3. set innerText
//         li.innerText = post.title;

        // 4. append li into postContainer
//         postContainer.appendChild(li);
//     })
    
    
    
    // for loop
    // for (let i = 0; i < posts.length; i++) {
    //     console.log(posts[i]);
    // }

    // for-of loop
    // for(let post of posts) {
    //     console.log(post);
    // }

// }



const displayPosts = (posts) => {
    // 1. get the container and empty the container
    const postContainer = document.getElementById('post-container');
    postContainer.innerHTML = "";

    posts.forEach(post => {
        // 2. create HTML element
        const  postCard = document.createElement('div');
        
        // 3. set innerHTML
        postCard.innerHTML = `
        <div class="post-card">
            <h2>${post.title}</h2>
            <p>${post.body}</p>
        </div>
        `;

        // 4. append postCard into postContainer
        postContainer.appendChild(postCard);
    })
}

loadPost();

// Sample Data
// {
//     "userId": 1,
//     "id": 1,
//     "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
//     "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
// }