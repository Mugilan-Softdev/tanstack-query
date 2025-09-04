import { NextResponse } from "next/server";
import dbConnect from "@/server/lib/dbConnect";
import userModel from "@/server/models/userModel";

// Get all users
// Get all users with pagination
export async function getUsers(req) {
  try {
    await dbConnect();

    // Read query params (?page=1&limit=10&search=abc)
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const search = searchParams.get("search") || "";

    // Calculate skip
    const skip = (page - 1) * limit;

    // Build filter for search
    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { address: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    // Get total count with filter
    const totalUsers = await userModel.countDocuments(filter);

    // Fetch users with pagination + search
    const users = await userModel
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return NextResponse.json({
      success: true,
      data: users,
      pagination: {
        total: totalUsers,
        page,
        limit,
        totalPages: Math.ceil(totalUsers / limit),
      },
    });
  } catch (error) {
    console.error("Error in getUsers:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}



// Create a new user
export async function createUser(request) {
  try {
    await dbConnect();

    const data = await request.json();

    if (!data.name || !data.email || !data.age || !data.address) {
      return NextResponse.json(
        {
          success: false,
          error: "All fields (name, email, age, address) are required",
        },
        { status: 400 }
      );
    }

    const user = await userModel.create(data);
    return NextResponse.json({ success: true, data: user });
  } catch (error) {
    console.error("Error creating user:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: "A user with this email already exists" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// Update user by ID
export async function updateUser(request) {
  try {
    await dbConnect();
    const data = await request.json();

    if (!data.id) {
      return NextResponse.json(
        { success: false, error: "User ID is required" },
        { status: 400 }
      );
    }

    const user = await userModel.findByIdAndUpdate(data.id, data, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: user });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// Delete user by ID
export async function deleteUser(request) {
  try {
    await dbConnect();
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json(
        { success: false, error: "User ID is required" },
        { status: 400 }
      );
    }

    const user = await userModel.findByIdAndDelete(id);

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: {} });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

