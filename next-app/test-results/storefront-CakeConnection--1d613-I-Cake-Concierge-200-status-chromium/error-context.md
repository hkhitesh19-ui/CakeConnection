# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: storefront.spec.ts >> CakeConnection Critical Storefront & Admin Flows >> Homepage loads with AI Cake Concierge & 200 status
- Location: tests\e2e\storefront.spec.ts:4:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "http://127.0.0.1:3005/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - generic [ref=e4]:
      - generic [ref=e5]: ✨ Free Delivery all Over Vadodara | Same Day Delivery in Vadodara ✨
      - link "2 Hour Delivery Gifts" [ref=e7] [cursor=pointer]:
        - /url: cakes?delivery=superfast
    - navigation [ref=e26]:
      - generic [ref=e28]:
        - link [ref=e30] [cursor=pointer]:
          - /url: ""
          - img "Cake Connection" [ref=e31]
        - generic [ref=e32]:
          - link "Cakes" [ref=e34] [cursor=pointer]:
            - /url: cakes
          - link "Flower Bouquets" [ref=e39] [cursor=pointer]:
            - /url: flowers
          - link "Combos" [ref=e44] [cursor=pointer]:
            - /url: combos
          - link "2 Hour Delivery Gifts" [ref=e49] [cursor=pointer]:
            - /url: cakes?delivery=superfast
        - textbox "Search fresh cakes, flavours..." [ref=e75]
        - generic [ref=e76]:
          - link "Wishlist" [ref=e77] [cursor=pointer]:
            - /url: wishlist
          - link "Shopping cart" [ref=e80] [cursor=pointer]:
            - /url: cart
          - link "My account" [ref=e84] [cursor=pointer]:
            - /url: account
          - link "Order on WhatsApp" [ref=e88] [cursor=pointer]:
            - /url: https://wa.me/917203824012?text=Hi!%20I%27d%20like%20to%20place%20an%20order.
  - main [ref=e92]:
    - generic [ref=e93]:
      - img "Cake Connection" [ref=e96]
      - heading "CAKE CONNECTION" [level=1] [ref=e98]
      - paragraph [ref=e100]: Crafted For Emotions
    - generic [ref=e103]:
      - generic [ref=e104]:
        - generic [ref=e106]:
          - img "SuperFast 60-90 Min Delivery" [ref=e107]
          - link "Order Express Now" [ref=e108] [cursor=pointer]:
            - /url: cakes
        - generic [ref=e115]:
          - heading "Fresh Live Cake & Flower Delivery in Vadodara" [level=1] [ref=e116]
          - paragraph [ref=e117]: Looking for fresh, delicious cakes and vibrant flower bouquets in Vadodara? Cake Connection offers same-day and midnight online delivery across Vadodara, including Manjalpur, Alkapuri, and Gotri. From customized theme cakes to fresh flower combos, order online at cakeconnection.in for guaranteed freshness and on-time delivery.
      - generic [ref=e119]:
        - generic [ref=e120]: AI Cake Concierge · Instant Match
        - heading "Tell us the occasion, flavour & budget" [level=3] [ref=e124]
        - generic [ref=e125]:
          - textbox "e.g. \"Chocolate anniversary cake under 1000 for 2hr delivery\"" [ref=e130]
          - button "Find Cakes" [ref=e131] [cursor=pointer]
      - generic [ref=e134]:
        - link "Bestsellers Bestsellers" [ref=e135] [cursor=pointer]:
          - /url: cakes
          - img "Bestsellers" [ref=e137]
          - generic [ref=e138]: Bestsellers
        - link "Birthday Cakes Birthday Cakes" [ref=e139] [cursor=pointer]:
          - /url: birthday-cake-vadodara
          - img "Birthday Cakes" [ref=e141]
          - generic [ref=e142]: Birthday Cakes
        - link "All Cakes All Cakes" [ref=e143] [cursor=pointer]:
          - /url: cakes/vadodara
          - img "All Cakes" [ref=e145]
          - generic [ref=e146]: All Cakes
        - link "Flower Bouquets Flower Bouquets" [ref=e147] [cursor=pointer]:
          - /url: flowers/vadodara
          - img "Flower Bouquets" [ref=e149]
          - generic [ref=e150]: Flower Bouquets
        - link "Combos Combos" [ref=e151] [cursor=pointer]:
          - /url: combos
          - img "Combos" [ref=e153]
          - generic [ref=e154]: Combos
        - link "Anniversary Anniversary" [ref=e155] [cursor=pointer]:
          - /url: anniversary-cake-vadodara
          - img "Anniversary" [ref=e157]
          - generic [ref=e158]: Anniversary
        - link "Same Day (2h) Same Day (2h)" [ref=e159] [cursor=pointer]:
          - /url: same-day-cake-delivery-vadodara
          - img "Same Day (2h)" [ref=e161]
          - generic [ref=e162]: Same Day (2h)
        - link "Midnight Midnight" [ref=e163] [cursor=pointer]:
          - /url: midnight-cake-delivery-vadodara
          - img "Midnight" [ref=e165]
          - generic [ref=e166]: Midnight
      - generic [ref=e168]:
        - heading "Shop by Occasion" [level=2] [ref=e169]
        - generic [ref=e170]:
          - link "Birthday Cakes Birthday Cakes Shop Now →" [ref=e171] [cursor=pointer]:
            - /url: birthday-cake-vadodara
            - generic [ref=e172]:
              - img "Birthday Cakes" [ref=e173]
              - generic [ref=e175]:
                - generic [ref=e176]: Birthday Cakes
                - generic [ref=e177]:
                  - text: Shop Now
                  - generic [ref=e178]: →
          - link "Anniversary Cakes Anniversary Cakes Shop Now →" [ref=e179] [cursor=pointer]:
            - /url: anniversary-cake-vadodara
            - generic [ref=e180]:
              - img "Anniversary Cakes" [ref=e181]
              - generic [ref=e183]:
                - generic [ref=e184]: Anniversary Cakes
                - generic [ref=e185]:
                  - text: Shop Now
                  - generic [ref=e186]: →
          - link "Love & Romance (Flowers) Love & Romance (Flowers) Shop Now →" [ref=e187] [cursor=pointer]:
            - /url: flowers/vadodara
            - generic [ref=e188]:
              - img "Love & Romance (Flowers)" [ref=e189]
              - generic [ref=e191]:
                - generic [ref=e192]: Love & Romance (Flowers)
                - generic [ref=e193]:
                  - text: Shop Now
                  - generic [ref=e194]: →
          - link "Gift Combos Gift Combos Shop Now →" [ref=e195] [cursor=pointer]:
            - /url: combos
            - generic [ref=e196]:
              - img "Gift Combos" [ref=e197]
              - generic [ref=e199]:
                - generic [ref=e200]: Gift Combos
                - generic [ref=e201]:
                  - text: Shop Now
                  - generic [ref=e202]: →
          - link "Custom Photo Cakes Custom Photo Cakes Shop Now →" [ref=e203] [cursor=pointer]:
            - /url: photo-cake-vadodara
            - generic [ref=e204]:
              - img "Custom Photo Cakes" [ref=e205]
              - generic [ref=e207]:
                - generic [ref=e208]: Custom Photo Cakes
                - generic [ref=e209]:
                  - text: Shop Now
                  - generic [ref=e210]: →
      - generic [ref=e213]:
        - generic [ref=e214]:
          - img "Express Celebrations" [ref=e216]
          - generic [ref=e218]: Express Special
          - generic [ref=e219]:
            - heading "Express Celebrations" [level=3] [ref=e220]
            - paragraph [ref=e221]: Lightning fast 60 to 90 minute cake delivery across Vadodara
            - link "Order Express Cake" [ref=e223] [cursor=pointer]:
              - /url: cakes
        - generic [ref=e228]:
          - img "Fresh Rose Bouquets" [ref=e230]
          - generic [ref=e232]: Fresh Blooms
          - generic [ref=e233]:
            - heading "Fresh Rose Bouquets" [level=3] [ref=e234]
            - paragraph [ref=e235]: Fragrant farm-fresh roses hand-curated to express emotions
            - link "Send Fresh Flowers" [ref=e237] [cursor=pointer]:
              - /url: flowers?search=love
        - generic [ref=e242]:
          - img "Anniversary Hampers" [ref=e244]
          - generic [ref=e246]: Best Combos
          - generic [ref=e247]:
            - heading "Anniversary Hampers" [level=3] [ref=e248]
            - paragraph [ref=e249]: Exquisite combinations of premium cakes and fresh bouquets
            - link "Explore Combos" [ref=e251] [cursor=pointer]:
              - /url: combos
      - generic [ref=e257]:
        - generic [ref=e258]:
          - generic [ref=e259]:
            - generic [ref=e260]: Curated Gift Sets
            - heading "Perfect Gift Combos" [level=2] [ref=e261]
          - link "View All →" [ref=e262] [cursor=pointer]:
            - /url: combos
            - text: View All
            - generic [ref=e263]: →
        - generic [ref=e265]:
          - generic [ref=e266]: 🎁
          - generic [ref=e267]: Coming Soon
          - heading "Curated Gift Combos Launching Soon!" [level=3] [ref=e268]
          - paragraph [ref=e269]: We are preparing exciting celebration bundles, cake + teddy combos, and luxury hampers for Vadodara. Stay tuned!
          - link "Explore Fresh Handcrafted Cakes →" [ref=e270] [cursor=pointer]:
            - /url: cakes
      - generic [ref=e272]:
        - generic [ref=e273]:
          - paragraph [ref=e274]: Gifting Made Easy
          - heading "Choose The Perfect Gift" [level=2] [ref=e275]
        - generic [ref=e277]:
          - generic [ref=e278]:
            - heading "Shop by Occasion" [level=3] [ref=e279]
            - generic [ref=e284]:
              - link [ref=e286] [cursor=pointer]:
                - /url: birthday-cake-vadodara
                - img "Birthday Special" [ref=e287]
                - generic [ref=e289]:
                  - heading "Birthday Special" [level=4] [ref=e290]
                  - paragraph [ref=e291]: Celebrate another beautiful year with sweet surprises
              - link [ref=e293] [cursor=pointer]:
                - /url: anniversary-cake-vadodara
                - img "Anniversary Special" [ref=e294]
                - generic [ref=e296]:
                  - heading "Anniversary Special" [level=4] [ref=e297]
                  - paragraph [ref=e298]: Make love grow with premium flowers and cakes
              - link [ref=e300] [cursor=pointer]:
                - /url: flowers/vadodara
                - img "Love & Romance" [ref=e301]
                - generic [ref=e303]:
                  - heading "Love & Romance" [level=4] [ref=e304]
                  - paragraph [ref=e305]: Fresh red roses to express your deepest emotions
              - link [ref=e307] [cursor=pointer]:
                - /url: combos
                - img "Gift Combos" [ref=e308]
                - generic [ref=e310]:
                  - heading "Gift Combos" [level=4] [ref=e311]
                  - paragraph [ref=e312]: Perfect hampers to celebrate their success
          - generic [ref=e313]:
            - heading "Shop by Recipient" [level=3] [ref=e314]
            - generic [ref=e320]:
              - link [ref=e322] [cursor=pointer]:
                - /url: flowers/vadodara
                - img "For Her" [ref=e323]
                - generic [ref=e325]:
                  - heading "For Her" [level=4] [ref=e326]
                  - paragraph [ref=e327]: Beautiful bouquets and sweet treats she will love
              - link [ref=e329] [cursor=pointer]:
                - /url: chocolate-cake-vadodara
                - img "For Him" [ref=e330]
                - generic [ref=e332]:
                  - heading "For Him" [level=4] [ref=e333]
                  - paragraph [ref=e334]: Premium cakes and gift hampers crafted for him
              - link [ref=e336] [cursor=pointer]:
                - /url: photo-cake-vadodara
                - img "Custom Photo Cakes" [ref=e337]
                - generic [ref=e339]:
                  - heading "Custom Photo Cakes" [level=4] [ref=e340]
                  - paragraph [ref=e341]: Turn your cherished memories into edible delicious art
              - link [ref=e343] [cursor=pointer]:
                - /url: same-day-cake-delivery-vadodara
                - img "Same Day Celebrations" [ref=e344]
                - generic [ref=e346]:
                  - heading "Same Day Celebrations" [level=4] [ref=e347]
                  - paragraph [ref=e348]: Freshly baked cakes delivered within hours across Vadodara
      - generic [ref=e351]:
        - generic [ref=e352]:
          - heading "Same Day Delivery" [level=3] [ref=e359]
          - paragraph [ref=e360]: Order by 5 PM
        - generic [ref=e361]:
          - heading "60-90 Min Express" [level=3] [ref=e366]
          - paragraph [ref=e367]: Superfast Delivery
        - generic [ref=e368]:
          - heading "100% Eggless" [level=3] [ref=e373]
          - paragraph [ref=e374]: Pure Vegetarian Cakes
        - generic [ref=e375]:
          - heading "Secure Payments" [level=3] [ref=e379]
          - paragraph [ref=e380]: Razorpay Protected
        - generic [ref=e381]:
          - heading "Freshness Guaranteed" [level=3] [ref=e386]
          - paragraph [ref=e387]: Baked Fresh Daily
      - generic [ref=e389]:
        - generic [ref=e390]:
          - generic [ref=e391]: Vadodara's Local Live Bakery Advantage
          - heading "Why Vadodara Chooses Cake Connection" [level=2] [ref=e396]
          - paragraph [ref=e397]: Pan-India gift portals outsource your celebration to unknown vendors. As Vadodara's homegrown live bakery, we bake fresh, deliver hot, and treat your celebration like family.
        - table [ref=e400]:
          - rowgroup [ref=e401]:
            - row [ref=e402]:
              - columnheader "Key Quality Parameter" [ref=e403]
              - columnheader "Cake Connection (Local)" [ref=e404]
              - columnheader "Pan-India Portals (FNP, Bakingo, Winni)" [ref=e409]
          - rowgroup [ref=e410]:
            - row [ref=e411]:
              - cell "Bakery Kitchen Freshness" [ref=e412]
              - cell "100% Baked-to-Order live upon confirmation. Never frozen or pre-made." [ref=e413]
              - cell "Pre-baked frozen sponges stored for days and outsourced to third parties." [ref=e419]
            - row [ref=e426]:
              - cell "Local Physical Presence" [ref=e427]
              - cell "Own Live Bakery at RutuPlatina Complex, Manjalpur, Vadodara." [ref=e428]
              - cell "National aggregator portals with zero owned physical kitchens in Vadodara." [ref=e434]
            - row [ref=e441]:
              - cell "Express Delivery Speed" [ref=e442]
              - cell "⚡ 60 to 90 min superfast delivery from local live ovens in Vadodara." [ref=e443]
              - cell "3 to 6 hours or unpredictable delivery times via third-party couriers." [ref=e449]
            - row [ref=e456]:
              - cell "100% Pure Vegetarian (Eggless)" [ref=e457]
              - cell "Strictly dedicated egg-free facility. Zero risk of egg cross-contamination." [ref=e458]
              - cell "Shared commercial kitchens handling both egg and eggless items." [ref=e464]
            - row [ref=e471]:
              - cell "Custom Cake Customization" [ref=e472]
              - cell "Direct WhatsApp photo discussion with our master decorators in Manjalpur." [ref=e473]
              - cell "Automated chatbots and impersonal customer care ticketing loops." [ref=e479]
        - generic [ref=e486]:
          - generic [ref=e487]:
            - generic [ref=e488]: 4.6 ★
            - generic [ref=e489]: 690+ Verified Google Reviews
          - generic [ref=e490]:
            - generic [ref=e491]: 60-90 Min
            - generic [ref=e492]: Express Delivery in Vadodara
          - generic [ref=e493]:
            - generic [ref=e494]: 100%
            - generic [ref=e495]: Dedicated Pure Veg & Eggless
          - generic [ref=e496]:
            - generic [ref=e497]: 25+ Areas
            - generic [ref=e498]: Covered Across Vadodara
        - generic [ref=e499]:
          - generic [ref=e500]:
            - heading "Looking for a custom cake or instant delivery in Vadodara?" [level=4] [ref=e501]
            - paragraph [ref=e502]: Visit our live bakery at Eva Mall Road, Manjalpur or order online in 2 minutes.
          - generic [ref=e503]:
            - link "Order Online Now" [ref=e504] [cursor=pointer]:
              - /url: cakes
            - link "WhatsApp Chef" [ref=e505] [cursor=pointer]:
              - /url: https://wa.me/917203824012?text=Hi!%20I%27d%20like%20to%20place%20an%20order.
      - generic [ref=e510]:
        - generic [ref=e511]:
          - generic [ref=e512]: Google Customer Reviews
          - heading "What Our Customers Say" [level=2] [ref=e519]
          - generic [ref=e520]:
            - generic [ref=e521]:
              - generic [ref=e527]: "4.6"
              - generic [ref=e539]: (690+ Google Reviews)
            - link "Write a Review" [ref=e540] [cursor=pointer]:
              - /url: https://g.page/r/CfA2zsVxH2jOEBM/review
        - generic [ref=e546]:
          - generic [ref=e548]:
            - generic [ref=e549]:
              - generic [ref=e550]:
                - generic [ref=e551]:
                  - generic "5 out of 5 stars" [ref=e552]
                  - generic [ref=e563]: 5.0 / 5.0
                - generic [ref=e564]: Verified Google Review
              - blockquote [ref=e569]: “Ordered custom cake for my daughter's birthday. They prepared it live in 30 minutes! Super fresh, moist and the chocolate truffle flavor was out of this world. Highly recommend Cake Connection Vadodara!”
              - generic [ref=e570]:
                - generic [ref=e571]:
                  - generic [ref=e572]: H
                  - generic [ref=e580]:
                    - paragraph [ref=e581]: Hardik Prajapati
                    - paragraph [ref=e582]: Manjalpur, Vadodara • 2 days ago
                - link "Read on Google Maps" [ref=e583] [cursor=pointer]:
                  - /url: https://g.page/r/CfA2zsVxH2jOEBM/review
            - generic [ref=e589]:
              - generic [ref=e590]:
                - img "Rich Dutch Chocolate Truffle" [ref=e591]
                - generic [ref=e592]: 📸 Customer Cake Photo
              - generic [ref=e594]:
                - paragraph [ref=e595]: 🎂 Rich Dutch Chocolate Truffle
                - paragraph [ref=e596]: Delivered & Verified
          - button "Previous review" [ref=e598] [cursor=pointer]
          - button "Next review" [ref=e602] [cursor=pointer]
          - generic [ref=e605]:
            - button "Go to review 1" [ref=e606] [cursor=pointer]
            - button "Go to review 2" [ref=e607] [cursor=pointer]
            - button "Go to review 3" [ref=e608] [cursor=pointer]
            - button "Go to review 4" [ref=e609] [cursor=pointer]
            - button "Go to review 5" [ref=e610] [cursor=pointer]
            - button "Go to review 6" [ref=e611] [cursor=pointer]
            - button "Go to review 7" [ref=e612] [cursor=pointer]
            - button "Go to review 8" [ref=e613] [cursor=pointer]
      - generic [ref=e615]:
        - generic [ref=e616]:
          - generic [ref=e617]: "@cakeconnection"
          - heading "Follow Our Sweet Journey" [level=2] [ref=e621]
          - paragraph [ref=e622]: Join thousands of happy customers sharing their Cake Connection moments
        - generic [ref=e623]:
          - link [ref=e624] [cursor=pointer]:
            - /url: https://www.instagram.com/cakeconnection
            - img "Chocolate dreams delivered ✨" [ref=e625]
            - generic [ref=e627]:
              - generic [ref=e628]:
                - generic [ref=e629]: 2.4K
                - generic [ref=e632]: "186"
              - paragraph [ref=e635]: Chocolate dreams delivered ✨
          - link [ref=e639] [cursor=pointer]:
            - /url: https://www.instagram.com/cakeconnection
            - img "Fresh roses, fresh love 🌹" [ref=e640]
            - generic [ref=e642]:
              - generic [ref=e643]:
                - generic [ref=e644]: 3.1K
                - generic [ref=e647]: "245"
              - paragraph [ref=e650]: Fresh roses, fresh love 🌹
          - link [ref=e654] [cursor=pointer]:
            - /url: https://www.instagram.com/cakeconnection
            - img "Red Velvet perfection 🎂" [ref=e655]
            - generic [ref=e657]:
              - generic [ref=e658]:
                - generic [ref=e659]: 1.8K
                - generic [ref=e662]: "142"
              - paragraph [ref=e665]: Red Velvet perfection 🎂
          - link [ref=e669] [cursor=pointer]:
            - /url: https://www.instagram.com/cakeconnection
            - img "Luxury blooms for her 💐" [ref=e670]
            - generic [ref=e672]:
              - generic [ref=e673]:
                - generic [ref=e674]: 2.7K
                - generic [ref=e677]: "203"
              - paragraph [ref=e680]: Luxury blooms for her 💐
          - link [ref=e684] [cursor=pointer]:
            - /url: https://www.instagram.com/cakeconnection
            - img "The ultimate surprise combo 🎁" [ref=e685]
            - generic [ref=e687]:
              - generic [ref=e688]:
                - generic [ref=e689]: 4.2K
                - generic [ref=e692]: "389"
              - paragraph [ref=e695]: The ultimate surprise combo 🎁
          - link [ref=e699] [cursor=pointer]:
            - /url: https://www.instagram.com/cakeconnection
            - img "Black Forest forever 🍫" [ref=e700]
            - generic [ref=e702]:
              - generic [ref=e703]:
                - generic [ref=e704]: 1.5K
                - generic [ref=e707]: "118"
              - paragraph [ref=e710]: Black Forest forever 🍫
        - link "Follow @cakeconnection" [ref=e715] [cursor=pointer]:
          - /url: https://www.instagram.com/cakeconnection
      - generic [ref=e719]:
        - generic [ref=e720]:
          - generic [ref=e721]: Got Questions?
          - heading "Frequently Asked Questions" [level=2] [ref=e726]
          - paragraph [ref=e727]: Everything you need to know about fresh eggless cakes, 2-hour delivery, and flower delivery across Vadodara.
          - generic [ref=e728]:
            - button "All Questions (18)" [ref=e729] [cursor=pointer]
            - button "🚚 Delivery & Timings" [ref=e731] [cursor=pointer]
            - button "🎂 Cakes & Eggless" [ref=e733] [cursor=pointer]
            - button "💐 Flowers & Gifts" [ref=e735] [cursor=pointer]
            - button "💳 Payments & Guarantee" [ref=e737] [cursor=pointer]
        - generic [ref=e739]:
          - generic [ref=e740]:
            - button "What areas do you deliver to in Vadodara, and is delivery free?" [expanded] [ref=e741] [cursor=pointer]
            - generic [ref=e745]: Yes! We offer free same-day cake delivery across all major localities of Vadodara including Alkapuri, Gotri, Manjalpur, Akota, Fatehgunj, Karelibaug, Sayajigunj, Vasna Road, Waghodia Road, Sama, Subhanpura, Atladra, and Harni. We cover over 20+ pin codes across Vadodara. Standard delivery is completely free for orders above ₹499 with no hidden charges.
          - button "How does 2-hour express cake delivery work in Vadodara?" [ref=e748] [cursor=pointer]
          - button "What are your same-day delivery time slots in Vadodara?" [ref=e753] [cursor=pointer]
          - button "What is the cut-off time for same-day cake delivery in Vadodara?" [ref=e758] [cursor=pointer]
          - button "How do I order a cake from CakeConnection in Vadodara?" [ref=e763] [cursor=pointer]
          - button "Are all cakes at CakeConnection 100% eggless and freshly baked?" [ref=e768] [cursor=pointer]
          - button "Kitne logon ke liye kitne weight ki cake order karni chahiye?" [ref=e773] [cursor=pointer]
          - button "Can I order custom photo cakes and personalized designer cakes in Vadodara?" [ref=e778] [cursor=pointer]
          - button "Can I write a personalized message on the cake? Is it free?" [ref=e783] [cursor=pointer]
          - button "Where can I get a fresh live cake baked in 5 minutes in Vadodara?" [ref=e788] [cursor=pointer]
          - button "Which is the best 100% eggless bakery in Vadodara for custom theme cakes?" [ref=e793] [cursor=pointer]
          - button "Can I send fresh flower bouquets, chocolates, and greeting cards with the cake?" [ref=e798] [cursor=pointer]
          - button "How to send fresh roses and cakes together anywhere in Vadodara on the same day?" [ref=e803] [cursor=pointer]
          - button "Kis occasion pe kaun si flowers bhejni chahiye?" [ref=e808] [cursor=pointer]
          - button "Are the flowers delivered fresh and hand-arranged?" [ref=e813] [cursor=pointer]
          - button "What payment methods do you accept? Is Cash on Delivery (COD) available?" [ref=e818] [cursor=pointer]
          - button "What if the recipient is not available at the delivery address?" [ref=e823] [cursor=pointer]
          - button "What is your cancellation and 100% Satisfaction Guarantee policy?" [ref=e828] [cursor=pointer]
        - generic [ref=e832]:
          - generic [ref=e833]:
            - heading "Still have questions or need a custom design?" [level=4] [ref=e834]
            - paragraph [ref=e835]: Our cake artists are online 24/7 on WhatsApp to help with custom orders & quick queries.
          - link "Chat on WhatsApp" [ref=e836] [cursor=pointer]:
            - /url: https://wa.me/917203824012?text=Hi!%20I%27d%20like%20to%20place%20an%20order.
      - generic [ref=e849]:
        - heading "Ready to Make Someone Smile?" [level=2] [ref=e850]
        - paragraph [ref=e851]: Order your perfect cake or bouquet today
        - generic [ref=e852]:
          - link "Explore Cakes" [ref=e853] [cursor=pointer]:
            - /url: cakes
          - link "Send Flowers" [ref=e857] [cursor=pointer]:
            - /url: flowers
        - link "Or Order on WhatsApp" [ref=e864] [cursor=pointer]:
          - /url: https://wa.me/917203824012?text=Hi!%20I%27d%20like%20to%20place%20an%20order.
  - contentinfo [ref=e868]:
    - generic [ref=e872]:
      - generic [ref=e873]:
        - heading "Join the Sweet Circle" [level=3] [ref=e874]
        - paragraph [ref=e875]: Get exclusive offers, new arrivals, and sweet inspirations delivered to your inbox.
      - generic [ref=e876]:
        - textbox "Your email address" [ref=e877]
        - button "Subscribe" [ref=e878]
    - generic [ref=e881]:
      - generic [ref=e882]:
        - generic [ref=e883]:
          - link [ref=e884] [cursor=pointer]:
            - /url: ""
            - img "Cake Connection Logo" [ref=e885]
          - paragraph [ref=e886]: Delivering happiness with premium cakes and beautiful flower bouquets across Vadodara.
          - generic [ref=e887]:
            - link "Instagram" [ref=e888] [cursor=pointer]:
              - /url: https://www.instagram.com/cakeconnection
            - link "Facebook" [ref=e891] [cursor=pointer]:
              - /url: https://www.facebook.com/cakeconnection
            - link "YouTube" [ref=e894] [cursor=pointer]:
              - /url: "#"
        - generic [ref=e897]:
          - heading "Shop Cakes" [level=4] [ref=e898]
          - list [ref=e899]:
            - listitem [ref=e900]:
              - link "All Cakes" [ref=e901] [cursor=pointer]:
                - /url: cakes
            - listitem [ref=e902]:
              - link "Flower Bouquets" [ref=e903] [cursor=pointer]:
                - /url: flowers/vadodara
            - listitem [ref=e904]:
              - link "Gift Combos" [ref=e905] [cursor=pointer]:
                - /url: combos
            - listitem [ref=e906]:
              - link "Same Day Delivery (2-4 Hrs)" [ref=e907] [cursor=pointer]:
                - /url: same-day-cake-delivery-vadodara
            - listitem [ref=e908]:
              - link "100% Eggless Cakes" [ref=e909] [cursor=pointer]:
                - /url: eggless-cake-delivery-vadodara
        - generic [ref=e910]:
          - heading "Celebrations" [level=4] [ref=e911]
          - list [ref=e912]:
            - listitem [ref=e913]:
              - link "Birthday Cakes" [ref=e914] [cursor=pointer]:
                - /url: birthday-cake-vadodara
            - listitem [ref=e915]:
              - link "Anniversary Cakes" [ref=e916] [cursor=pointer]:
                - /url: anniversary-cake-vadodara
            - listitem [ref=e917]:
              - link "Photo Print Cakes" [ref=e918] [cursor=pointer]:
                - /url: photo-cake-vadodara
            - listitem [ref=e919]:
              - link "Designer & Theme Cakes" [ref=e920] [cursor=pointer]:
                - /url: designer-cake-vadodara
            - listitem [ref=e921]:
              - link "1st Birthday Cakes" [ref=e922] [cursor=pointer]:
                - /url: 1st-birthday-cake-vadodara
            - listitem [ref=e923]:
              - link "Chocolate Truffle Cakes" [ref=e924] [cursor=pointer]:
                - /url: chocolate-cake-vadodara
            - listitem [ref=e925]:
              - link "Red Velvet Cakes" [ref=e926] [cursor=pointer]:
                - /url: red-velvet-cake-vadodara
        - generic [ref=e927]:
          - heading "Quick Links" [level=4] [ref=e928]
          - list [ref=e929]:
            - listitem [ref=e930]:
              - link "About Us" [ref=e931] [cursor=pointer]:
                - /url: about
            - listitem [ref=e932]:
              - link "Contact Us" [ref=e933] [cursor=pointer]:
                - /url: contact
            - listitem [ref=e934]:
              - link "Vadodara Cake Hub" [ref=e935] [cursor=pointer]:
                - /url: cakes/vadodara
            - listitem [ref=e936]:
              - link "Delivery Areas & Pincodes" [ref=e937] [cursor=pointer]:
                - /url: delivery-areas
            - listitem [ref=e938]:
              - link "FAQs & Sizing Guide" [ref=e939] [cursor=pointer]:
                - /url: faq
            - listitem [ref=e940]:
              - link "Shipping & Delivery Policy" [ref=e941] [cursor=pointer]:
                - /url: shipping-policy
            - listitem [ref=e942]:
              - link "Return & Refund Policy" [ref=e943] [cursor=pointer]:
                - /url: return-policy
        - generic [ref=e944]:
          - heading "Contact" [level=4] [ref=e945]
          - list [ref=e946]:
            - listitem [ref=e947]:
              - generic [ref=e951]: GF9 RutuPlatina Complex, Besides Duliram Pendawala, Eva Mall Rd, Manjalpur, Vadodara
            - listitem [ref=e952]:
              - link "+917203824012" [ref=e953] [cursor=pointer]:
                - /url: tel:+917203824012
            - listitem [ref=e956]:
              - link "Order.CakeConnection@gmail.com" [ref=e957] [cursor=pointer]:
                - /url: mailto:Order.CakeConnection@gmail.com
      - generic [ref=e961]:
        - generic [ref=e962]:
          - heading "Cake Delivery in Vadodara Localities (Same-Day & Express):" [level=5] [ref=e963]
          - link "View All Areas, Pincodes & ETA →" [ref=e964] [cursor=pointer]:
            - /url: delivery-areas
        - generic [ref=e965]:
          - generic [ref=e966]:
            - link "Cake Delivery Alkapuri" [ref=e967] [cursor=pointer]:
              - /url: cakes/vadodara/alkapuri
            - generic [ref=e968]: •
          - generic [ref=e969]:
            - link "Cake Delivery Gotri" [ref=e970] [cursor=pointer]:
              - /url: cakes/vadodara/gotri
            - generic [ref=e971]: •
          - generic [ref=e972]:
            - link "Cake Delivery Manjalpur" [ref=e973] [cursor=pointer]:
              - /url: cakes/vadodara/manjalpur
            - generic [ref=e974]: •
          - generic [ref=e975]:
            - link "Cake Delivery Akota" [ref=e976] [cursor=pointer]:
              - /url: cakes/vadodara/akota
            - generic [ref=e977]: •
          - generic [ref=e978]:
            - link "Cake Delivery Sayajigunj" [ref=e979] [cursor=pointer]:
              - /url: cakes/vadodara/sayajigunj
            - generic [ref=e980]: •
          - generic [ref=e981]:
            - link "Cake Delivery Fatehgunj" [ref=e982] [cursor=pointer]:
              - /url: cakes/vadodara/fatehgunj
            - generic [ref=e983]: •
          - generic [ref=e984]:
            - link "Cake Delivery Karelibaug" [ref=e985] [cursor=pointer]:
              - /url: cakes/vadodara/karelibaug
            - generic [ref=e986]: •
          - generic [ref=e987]:
            - link "Cake Delivery Old Padra Road" [ref=e988] [cursor=pointer]:
              - /url: cakes/vadodara/old-padra-road
            - generic [ref=e989]: •
          - generic [ref=e990]:
            - link "Cake Delivery Waghodia Road" [ref=e991] [cursor=pointer]:
              - /url: cakes/vadodara/waghodia-road
            - generic [ref=e992]: •
          - generic [ref=e993]:
            - link "Cake Delivery Subhanpura" [ref=e994] [cursor=pointer]:
              - /url: cakes/vadodara/subhanpura
            - generic [ref=e995]: •
          - generic [ref=e996]:
            - link "Cake Delivery Diwalipura" [ref=e997] [cursor=pointer]:
              - /url: cakes/vadodara/diwalipura
            - generic [ref=e998]: •
          - link "Cake Delivery Vadiwadi" [ref=e1000] [cursor=pointer]:
            - /url: cakes/vadodara/vadiwadi
    - generic [ref=e1003]:
      - paragraph [ref=e1004]: © 2026 Cake Connection. All rights reserved.
      - paragraph [ref=e1005]: Made with in Vadodara
  - link "Chat on WhatsApp":
    - /url: https://wa.me/917203824012?text=Hi!%20I%27d%20like%20to%20place%20an%20order.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('CakeConnection Critical Storefront & Admin Flows', () => {
  4  |   test('Homepage loads with AI Cake Concierge & 200 status', async ({ page }) => {
> 5  |     const response = await page.goto('/');
     |                                 ^ Error: page.goto: Test timeout of 30000ms exceeded.
  6  |     expect(response?.status()).toBe(200);
  7  |     await expect(page).toHaveTitle(/Cake\s*Connection/i);
  8  |     await expect(page.getByText(/AI Cake Concierge/i)).toBeVisible();
  9  |   });
  10 | 
  11 |   test('/homepage2 loads in CakeConnection Rose theme without errors', async ({ page }) => {
  12 |     const errors: string[] = [];
  13 |     page.on('pageerror', (err) => errors.push(err.message));
  14 | 
  15 |     const response = await page.goto('/homepage2');
  16 |     expect(response?.status()).toBe(200);
  17 | 
  18 |     const skipBtn = page.getByRole('button', { name: /Skip Intro/i });
  19 |     if (await skipBtn.isVisible().catch(() => false)) {
  20 |       await skipBtn.click();
  21 |     }
  22 | 
  23 |     await expect(page.getByText(/Every celebration/i)).toBeVisible();
  24 |     await expect(page.locator('#specials').getByText(/Today's Specials/i)).toBeVisible();
  25 |     expect(errors).toEqual([]);
  26 |   });
  27 | 
  28 |   test('/api/products returns live catalog and excludes deleted cakes', async ({ request }) => {
  29 |     const res = await request.get('/api/products?category=cakes');
  30 |     expect(res.status()).toBe(200);
  31 |     const json = await res.json();
  32 |     expect(json.success).toBe(true);
  33 |     expect(Array.isArray(json.data)).toBe(true);
  34 |     expect(json.data.length).toBeGreaterThan(0);
  35 | 
  36 |     const names = json.data.map((p: { name: string }) => p.name.toLowerCase());
  37 |     expect(names).not.toContain('minion theme birthday cake');
  38 |     expect(names).not.toContain('beautiful blackforest cake');
  39 |   });
  40 | 
  41 |   test('/cakes?delivery=same-day filters and renders cake cards', async ({ page }) => {
  42 |     await page.goto('/cakes?delivery=same-day');
  43 |     await expect(page.getByText(/Same Day Delivery/i).first()).toBeVisible();
  44 |   });
  45 | 
  46 |   test('/admin/cakes enforces Admin Auth gate cleanly', async ({ page }) => {
  47 |     const res = await page.goto('/admin/cakes');
  48 |     expect(res?.status()).toBe(200);
  49 |     await expect(page.getByText(/Admin/i).first()).toBeVisible();
  50 |   });
  51 | });
  52 | 
```