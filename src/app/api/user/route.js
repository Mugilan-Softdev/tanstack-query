import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from "@/server/controllers/userController";

export async function GET(request) {
  return getUsers(request);
}

export async function POST(request) {
  return createUser(request);
}

export async function PUT(request) {
  return updateUser(request);
}

export async function DELETE(request) {
  return deleteUser(request);
}
