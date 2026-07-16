# Condor Rent — Website

A responsive business website built for a construction equipment rental company, developed from scratch and deployed to production.

**Live site:** [condor-bg.net](https://condor-bg.net)

## Pages

- Home, About, Services, Contact
- Equipment categories: scaffolding, concrete mixers, formwork, metalwork
- Client recommendations / testimonials
- Contact form with PHP mail handling

## Stack

- HTML5 / CSS3 (custom + Bootstrap)
- Vanilla JavaScript + jQuery
- PHP (contact form backend, `send.php`)
- SEO basics: `sitemap.xml`, `robots.txt`, meta tags per page

## Notes

- `send.php` expects a real destination email to be set in the `$to` variable before deployment.
- `css/bootstrap.css`, `js/bootstrap.js`, and `js/jquery-3.4.1.min.js` are third-party libraries, not original code.
