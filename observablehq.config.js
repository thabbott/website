const pages = [
   {name: "Home", path: "/"},
   {name: "Publications", path: "/publications"},
]

const header = function(pages) {
   let html = "<ul>";
   for (const page of pages) {
      html += `<li><a href=${page.path}>${page.name}</a></li>`
   }
   html += "</ul>"
   return html;
}

export default {
  
  title: "Tristan H. Abbott",
  
  root: "src",
  pages: pages,
  style: "style/default.css",
  
  header: header(pages),
  sidebar: false,
  toc: false,
  pager: false,
  
  footer: null

};
