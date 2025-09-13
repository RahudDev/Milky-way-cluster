export const blogTitle = "Web Accessibility: Building Inclusive Websites";

const BlogPost4 = () => {
  return (
    <div className="container py-5">
      <h1 className="mb-4 fw-bold">{blogTitle}</h1>
      <p className="text-muted">August 7, 2025</p>

      <p>
        Web accessibility ensures that your website can be used by people with disabilities, 
        including those who use assistive technologies like screen readers. Building accessible 
        websites is not only a legal requirement in many cases but also expands your potential 
        audience and improves overall user experience.
      </p>
      <p>
        Use semantic HTML elements, proper heading structure, and alt text for images to make 
        your content accessible to screen readers. These practices also improve your SEO and 
        make your content more structured and meaningful.
      </p>
      <p>
        Ensure sufficient color contrast, provide keyboard navigation options, and design 
        forms that are easy to use with assistive technologies. These considerations benefit 
        all users, not just those with disabilities.
      </p>
      <p>
        Test your website with accessibility tools and real users to identify and fix 
        accessibility issues. Regular audits and user testing help ensure your site remains 
        accessible as you add new content and features.
      </p>
    </div>
  );
};

export default BlogPost4;


