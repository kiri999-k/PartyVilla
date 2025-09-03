import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="w-full border-t border-border bg-background py-6 md:py-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 md:grid-cols-4">
          {/* About */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold">About PartyVilla</h3>
            <p className="text-sm text-muted-foreground">
              Your one-stop shop for all party supplies and festive decorations in India.
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-muted-foreground hover:text-primary hover:underline">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-muted-foreground hover:text-primary hover:underline">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-muted-foreground hover:text-primary hover:underline">
                  Cart
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Categories */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/category/balloons" className="text-muted-foreground hover:text-primary hover:underline">
                  Balloons
                </Link>
              </li>
              <li>
                <Link href="/category/birthday-essentials" className="text-muted-foreground hover:text-primary hover:underline">
                  Birthday Essentials
                </Link>
              </li>
              <li>
                <Link href="/category/gifts" className="text-muted-foreground hover:text-primary hover:underline">
                  Gifts
                </Link>
              </li>
              <li>
                <Link href="/category/decorations" className="text-muted-foreground hover:text-primary hover:underline">
                  Decorations
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold">Contact Us</h3>
            <address className="text-sm text-muted-foreground not-italic">
              <p>123 Party Street</p>
              <p>Mumbai, Maharashtra 400001</p>
              <p>India</p>
            </address>
            <p className="text-sm text-muted-foreground">
              <a href="mailto:contact@partyvilla.in" className="hover:text-primary hover:underline">
                contact@partyvilla.in
              </a>
            </p>
          </div>
        </div>
        
        {/* Divider */}
        <div className="my-6 border-t border-border"></div>
        
        {/* Copyright & Credit */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} PartyVilla. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with ❤️ by <span className="font-semibold">Kush</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
