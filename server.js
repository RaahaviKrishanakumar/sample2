const express= require("express");
const app=express();

app.use(express.json());

let bookings=[];

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
});

{
    id: 1;
    movieName: "Avatar";
    customerName: "Kamal";
    ticketCount: 3;
}

let booking =[];

app.post("/bookings", (req, res) => {
  const booking = {
    id: bookings.length + 1,
    movieName: req.body.movieName,
    customerName: req.body.customerName,
    ticketCount: req.body.ticketCount
  };

  bookings.push(booking);

  res.status(201).json({
    message: "Booking added successfully",
    booking: booking
  });
});