const addPhotoButton = document.getElementById('open-add-form');
const photoForm = document.getElementById('add-photo-form');
const closePopup = document.getElementById('close-add');
const gallery = document.getElementById('gallery');
const photos = []
addPhotoButton.addEventListener('click', function(event){
    document.getElementById('add-popup').style.display = 'flex';
});

photoForm.addEventListener('submit', function(event){
    event.preventDefault();

    const newCard = document.createElement('article');
    newCard.classList += 'new-photo-card';
    newCard.innerHTML += `
        <div class="photo-card-img">
            <img src="${document.getElementById('photo-url').value}" alt="Фото" class="image__photo-card">
        </div>
        <div class="photo-card-info">
            <div class="photo-card-name">${document.getElementById('photo-title').value}</div>
            <div class="photo-card-location">${document.getElementById('photo-location').value}</div>
            <div class="photo-card-year">${document.getElementById('photo-year').value}</div>
        </div>
    `

    photos.push({
        urlPhoto : `${document.getElementById('photo-url').value}`,
        photoTitle : `${document.getElementById('photo-title').value}`,
        photoLocation : `${document.getElementById('photo-title').value}`,
        photoYear : `${document.getElementById('photo-year').value}`,
        photoTags : `${Array(document.getElementById('photo-tags').value)}`
    })
    gallery.append(newCard);

    this.reset();
    document.getElementById('add-popup').style.display = 'none';
});

closePopup.addEventListener('click', function(event){
    document.getElementById('add-popup').style.display = 'none';
});
