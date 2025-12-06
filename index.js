const mongoose = require('mongoose');

main() 
    .then(() => {
        console.log('Connected to MongoDB successfully')
    })
    .catch((err) => console.log(err));
async function main() {
    await mongoose.connect('mongodb://localhost:27017/test');
}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});

const User = mongoose.model('User', userSchema);


User.deleteMany({age:{$gt:17}}).then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err);
});


// User.findOneAndUpdate({name: 'Khushi'}, {age: 41}, {new: true})
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     });
 
// User.find({age: {$gt: 19}})
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// User.insertMany([
//     { name: 'sachin', email:'sachin@gmail.com',age:21},
//     { name: 'muskan', email:'muskan@gmail.com',age:19},
//     { name: 'aman', email:'aman@gmail.com',age:18},
// ]).then((dat)=>{
//     console.log(dat);
// });

// const user2 = new User({
//     name: 'Khushi',
//     email: 'Khushi@example.com',
//     age: 20,
// });
// user2.save()
//     .then((res) =>{
//          console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     });