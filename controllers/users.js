import Users from "../models/users.js";

async function getUsersWithinPages(req, res, next) {
  try {
    let { limit, page } = req.query;

    limit = parseInt(limit) || 10; 
    page = parseInt(page) || 1; 

    const skip = (page - 1) * limit;

    const users = await Users.find().limit(limit).skip(skip);
    res.json(users);
  } catch (err) {
    next(err);
  }
}

async function getUsers(req, res, next) {
  try {
    const users = await Users.find({});

    return res.send(users);
  } catch (error) {
    next(error);
  }
}

async function getUserById(req, res, next) {
  try {
    const user = await Users.findOne({ _id: req.params.id });
    res.send(user);
  } catch (error) {
    next(error);
  }
}

async function createUser(req, res, next) {
  try {
    console.log(req.body);
    const newUser = await Users.create(req.body);
    res.send(newUser);
  } catch (error) {
    next(error);
  }
}

async function updateUserById(req, res, next) {
  try {
    const updatedUser = await Users.findOneAndUpdate(
      { _id: req.params.id },
      req.body,
      { new: true },
    );
    res.send(updatedUser);
  } catch (error) {
    next(error);
  }
}

async function deleteUserById(req, res, next) {
  try {
    const deletedUser = await Users.findOneAndDelete({ _id: req.params.id });
    if (!deletedUser) {
      res.status(404).json({ message: "User not found" });
    }

    res.send(deletedUser);
  } catch (error) {
    next(error);
  }
}

export {
  getUsersWithinPages,
  getUserById,
  getUsers,
  createUser,
  updateUserById,
  deleteUserById,
};
