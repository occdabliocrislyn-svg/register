<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Illuminate\Http\Request;

class BlogController extends Controller
{
    public function fetchAllBlog(Request $request)
    {
        $blogs = Blog::get();
        return response()->json($blogs);
    }

    public function fetchBlog($id)
    {
        $blog = Blog::findOrFail($id);
        return response()->json($blog);
    }

    public function createBlog(Request $request)
    {
        $user_id = $request->user()->id;

        $request->validate([
            'title' => ['required'],
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png'],
            'description' => ['required'],
        ]);

        $image_url = $request->file('image')->store('blogs', 'public');

        Blog::create([
            'user_id' => $user_id,
            'title' => $request->title,
            'image' => $image_url,
            'description' => $request->description
        ]);

        return response()->json([
            'message' => 'Blog created successfully!'
        ], 200);
    }

    public function updateBlog(Request $request, $id)
    {
        $blog = Blog::findOrFail($id);

        $request->validate([
            'title' => ['required'],
            'description' => ['required'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png'],
        ]);

        if ($request->hasFile('image')) {
            $image_url = $request->file('image')->store('blogs', 'public');
            $blog->image = $image_url;
        }

        $blog->title = $request->title;
        $blog->description = $request->description;
        $blog->save();

        return response()->json(['message' => 'Blog updated successfully!']);
    }

    public function deleteBlog($id)
    {
        $blog = Blog::findOrFail($id);
        $blog->delete();

        return response()->json(['message' => 'Blog deleted successfully!']);
    }
}