const mongoose = require('mongoose');

main() 
    .then(() => {
        console.log('Connected to MongoDB successfully')
    })
    .catch((err) => console.log(err));
async function main() {
    await mongoose.connect('mongodb://localhost:27017/amazon' );
}
 const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    author: {
        type: String,   
    },
    price: {
        type: Number,
    },

 });
    const Book = mongoose.model('Book', bookSchema);

    let Book1 = new Book({
        title: 'The Great Gatsby',
        author: 'vishalrajak',
        price: 299,
    });
    Book1.save().then((res) => {
            console.log(res);
         }).catch((err) => {
            console.log(err);
         });