// const mongoose = require("mongoose");
// const ReviewModel = require("./src/model/reviewModel");

// function runTests() {
//   try {
//     // 1.Valid data
//     const review1 = await ReviewModel.create({
//       title: "Bahut accha product",
//       comment: "Delivery fast thi aur quality bhi acchi hai",
//       rating: 5,
//       reviewerName: "Rahul",
//     });
//     console.log("Saved review:", review1);

//     // 2.rating = 6 → error
//     try {
//       await ReviewModel.create({
//         title: "Invalid rating",
//         comment: "Rating too high",
//         rating: 6,
//         reviewerName: "Amit",
//       });
//     } catch (err) {
//       console.error("Error (rating=6):", err.message);
//     }

//     // 3.rating = 3.5 → error
//     try {
//       await ReviewModel.create({
//         title: "Decimal rating",
//         comment: "Should fail because not integer",
//         rating: 3.5,
//         reviewerName: "Sunil",
//       });
//     } catch (err) {
//       console.error("Error (rating=3.5):", err.message);
//     }

//     // 4.status = "blocked" → error
//     try {
//       await ReviewModel.create({
//         title: "Wrong status",
//         comment: "Blocked is not allowed",
//         rating: 2,
//         reviewerName: "Priya",
//         status: "blocked",
//       });
//     } catch (err) {
//       console.error("Error (status=blocked):", err.errors);
//     }

//   } finally {
//     await mongoose.disconnect();
//     console.log("Disconnected from MongoDB");
//   }
// }

// runTests();
