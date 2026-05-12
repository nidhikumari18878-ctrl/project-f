// Data Array
const profiles = [
{
    name:"Aryan",
    bio:"Frontend developer who loves UI design.",
    img:"https://picsum.photos/id/1011/300/400"
},
{
    name:"Priya",
    bio:"Creative photographer and traveler.",
    img:"https://picsum.photos/id/1005/300/400"
},
{
    name:"Rahul",
    bio:"Passionate gamer and streamer.",
    img:"https://picsum.photos/id/1012/300/400"
},
{
    name:"Neha",
    bio:"Minimalist UI/UX designer.",
    img:"https://picsum.photos/id/1027/300/400"
},
{
    name:"Karan",
    bio:"Fitness trainer and motivator.",
    img:"https://picsum.photos/id/1025/300/400"
},
{
    name:"Anjali",
    bio:"Music lover and singer.",
    img:"https://picsum.photos/id/1035/300/400"
},
{
    name:"Vikram",
    bio:"AI enthusiast and coder.",
    img:"https://picsum.photos/id/1040/300/400"
},
{
    name:"Sneha",
    bio:"Fashion blogger and influencer.",
    img:"https://picsum.photos/id/1052/300/400"
},
{
    name:"Aditya",
    bio:"Cybersecurity student.",
    img:"https://picsum.photos/id/1062/300/400"
},
{
    name:"Pooja",
    bio:"Adventure traveler and explorer.",
    img:"https://picsum.photos/id/1074/300/400"
}
];
function showUsers(arr){
    
    arr.forEach(user => {
        const card=document.createElement("div");
        card.classList.add("card");

        const img=document.createElement("img");
        img.src=user.img;
        img.classList.add("bg-img");

        const blurredLayer=document.createElement("div")
        blurredLayer.style.backgroundImage=`url(${user.img})`;
        blurredLayer.classList.add("blurred-layer");

        const content=document.createElement("div")
        content.classList.add("content");

        const heading=document.createElement("h3")
        heading.textContent=user.name;

         const para=document.createElement("p")
        para.textContent=user.bio;

        // append heading and paragraph to content
        content.appendChild(heading);
        content.appendChild(para);

        // append all to card
        card.appendChild(img);
        card.appendChild(blurredLayer);
        card.appendChild(content);

        // finally , append card to the body or any container
        
        document.querySelector(".cards").appendChild(card);

        
    });
}

showUsers(profiles);


let inp = document.querySelector(".inp");

inp.addEventListener("input", function () {

    let newUsers = profiles.filter((user) => {

        return user.name
        .toLowerCase()
        .startsWith(inp.value.toLowerCase());

    });

    document.querySelector(".cards").innerHTML = "";
     // If no user found
    if(newUsers.length === 0){

        document.querySelector(".cards").innerHTML = `
            <h2 style="color:white;">
                No User Exists 
            </h2>
        `;

    }else{

        showUsers(newUsers);

    }

});
