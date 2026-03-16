import React from 'react';

const BlogPost = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <div>
      <h1 className='text-red-500'>Blog Post No : {id}</h1>
    </div>
  );
};

export default BlogPost;