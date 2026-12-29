self.__MIDDLEWARE_MATCHERS = [
  {
    "regexp": "^\\/saafi-food-bd-demo(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!api|_next|images|uploads|admin|logo.png|icon.png|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*))(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$",
    "originalSource": "/((?!api|_next|images|uploads|admin|logo.png|icon.png|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)"
  }
];self.__MIDDLEWARE_MATCHERS_CB && self.__MIDDLEWARE_MATCHERS_CB()