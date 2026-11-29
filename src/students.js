import { ObjectId } from "mongodb";
import { db } from "./db.js";

const studentsCollection = db.collection("students");

export const getStudents = async (filter = {}) => {
  const students = await studentsCollection
    .find(filter)
    .sort({ lastName: 1, firstName: 1 })
    .toArray();

  return students;
};

export const getStudent = async (id) => {
  const student = await studentsCollection.findOne({ _id: new ObjectId(id) });

  return student;
};

export const insertStudent = async (student) => {
  const result = await studentsCollection.insertOne(student);
  //   console.log(result);
  return result.insertedId;
};

export const insertStudents = async (student) => {
  const result = await studentsCollection.insertMany(student);
  //   console.log(result);
  return result.insertedCount;
};

export const updateStudent = async (id, changes) => {
  if (!ObjectId.isValid(id)) {
    return false;
  }

  const result = await studentsCollection.updateOne(
    { _id: new ObjectId(id) },
    { $set: changes },
  );

  // console.log(result);
  return result.matchedCount === 1;
};

/**
 * Delete one student.
 * @param {string|ObjectId} id - the student's id
 * @returns {Promise<boolean>} true if a student was deleted
 */
export const deleteStudent = async (id) => {
  if (!ObjectId.isValid(id)) {
    return false;
  }

  const result = await studentsCollection.deleteOne({ _id: new ObjectId(id) });

  return result.deletedCount === 1;
};
