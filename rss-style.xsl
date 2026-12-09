<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
<xsl:output method="html" encoding="UTF-8"/>
<xsl:template match="/rss/channel"><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"/><title><xsl:value-of select="title"/></title>
<style>body{background:#111110;color:#ebeae4;font:1rem/1.6 system-ui;margin:3rem auto;max-width:48rem;padding:0 1.25rem}a{color:#ee8867}article{padding:1rem 0;border-top:1px solid #474740}h2{font-size:1.25rem}p{margin:.5rem 0}</style></head>
<body><h1><xsl:value-of select="title"/></h1><p>Subscribe with the address of this feed in your RSS reader.</p>
<xsl:for-each select="item"><article><h2><a href="{link}"><xsl:value-of select="title"/></a></h2><p><xsl:value-of select="description"/></p></article></xsl:for-each></body></html></xsl:template></xsl:stylesheet>
