const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/glamourglow', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    const db = mongoose.connection;
    const collection = db.collection('appointments');
    const appointments = await collection.find({ email: 'test@example.com' }).toArray();
    console.log("Appointments found in MongoDB:\n", JSON.stringify(appointments, null, 2));
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
