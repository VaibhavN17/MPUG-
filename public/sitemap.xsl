<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0" 
                xmlns:html="http://www.w3.org/TR/REC-html40"
                xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml">
      <head>
        <title>XML Sitemap | More Patil Udyog Samuh (MPUG)</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <style type="text/css">
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            color: #1C2620;
            background: #F4EEDF;
            margin: 0;
            padding: 40px 20px;
          }
          .container {
            max-width: 960px;
            margin: 0 auto;
            background: #fff;
            padding: 30px;
            border-radius: 6px;
            box-shadow: 0 4px 14px rgba(0,0,0,0.06);
            border: 1px solid rgba(28,38,32,0.12);
          }
          h1 {
            color: #24392E;
            font-size: 24px;
            margin-top: 0;
            margin-bottom: 10px;
          }
          p.intro {
            font-size: 14px;
            color: #555;
            margin-bottom: 24px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
          }
          th {
            background-color: #24392E;
            color: #F4EEDF;
            text-align: left;
            padding: 10px 14px;
            font-weight: 600;
          }
          td {
            padding: 10px 14px;
            border-bottom: 1px solid #eee;
          }
          tr:hover td {
            background-color: #FBF8F1;
          }
          a {
            color: #A8632E;
            text-decoration: none;
            font-weight: 500;
          }
          a:hover {
            text-decoration: underline;
          }
          .badge {
            background: #E8DFC7;
            padding: 2px 6px;
            border-radius: 3px;
            font-size: 11px;
            color: #24392E;
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>MPUG XML Sitemap</h1>
          <p class="intro">
            This XML sitemap is indexed by Google, Bing, and other search engines. It contains all bilingual (Marathi and English) landing pages for <strong>More Patil Udyog Samuh</strong>.
          </p>
          <table>
            <thead>
              <tr>
                <th width="65%">Page URL</th>
                <th width="15%">Priority</th>
                <th width="20%">Change Frequency</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td>
                    <a href="{sitemap:loc}">
                      <xsl:value-of select="sitemap:loc"/>
                    </a>
                  </td>
                  <td>
                    <span class="badge">
                      <xsl:value-of select="sitemap:priority"/>
                    </span>
                  </td>
                  <td>
                    <xsl:value-of select="sitemap:changefreq"/>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
