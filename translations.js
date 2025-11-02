// Translation data for Coffee House website
// This file contains all text translations for English and Khmer languages

const translations = {
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.menu': 'Menu',
        'nav.gallery': 'Gallery',
        'nav.contact': 'Contact',
        'nav.language': 'ភាសាខ្មែរ',

        // Hero Section
        'hero.title': 'Welcome to Coffee House',
        'hero.subtitle': 'Premium Coffee, Tea & Beverages',
        'hero.viewMenu': 'View Menu',
        'hero.contactUs': 'Contact Us',

        // About Section
        'about.title': 'About Our Coffee House',
        'about.subtitle': 'We serve the finest coffee and tea beverages made with premium ingredients.',
        'about.description': 'At Coffee House, we believe in quality and authenticity. Our skilled baristas craft each drink with care, using only the best coffee beans, fresh milk, and premium ingredients. From classic espresso drinks to specialty teas and creative beverages, we have something for everyone.',
        'about.feature1.title': 'Premium Ingredients',
        'about.feature1.desc': 'Only the finest quality products',
        'about.feature2.title': 'Expert Baristas',
        'about.feature2.desc': 'Skilled in the art of coffee',

        // Menu Section
        'menu.title': 'Our Coffee Menu',
        'menu.subtitle': 'Signature coffee drinks crafted with premium ingredients',
        'coffee.viewDetails': 'View Details',

        // Coffee Items
        'coffee.latte.name': 'Latte',
        'coffee.latte.description': 'Rich espresso with steamed milk and beautiful latte art. Smooth, creamy, and perfectly balanced.',
        'coffee.espresso.name': 'Espresso',
        'coffee.espresso.description': 'Pure, concentrated coffee shot with rich crema. For the true coffee connoisseur.',
        'coffee.iced.name': 'Iced Coffee',
        'coffee.iced.description': 'Refreshing cold brew with milk and ice. Perfect for hot summer days.',
        'coffee.americano.name': 'Americano',
        'coffee.americano.description': 'Espresso with hot water for a clean, bold flavor. Simple yet satisfying.',
        'coffee.frappuccino.name': 'Frappuccino',
        'coffee.frappuccino.description': 'Blended coffee drink with whipped cream and chocolate drizzle. A sweet treat!',
        'coffee.affogato.name': 'Affogato',
        'coffee.affogato.description': 'Espresso poured over vanilla ice cream. The perfect blend of hot and cold.',

        // Order Modal
        'order.title': 'Place Your Order',
        'order.quantity': 'Quantity',
        'order.name': 'Your Name',
        'order.phone': 'Phone Number',
        'order.notes': 'Special Instructions (Optional)',
        'order.notesPlaceholder': 'e.g., Extra hot, No sugar, etc.',
        'order.pickupDate': 'Pickup Date',
        'order.pickupTime': 'Pickup Time',
        'order.today': 'Today',
        'order.tomorrow': 'Tomorrow',
        'order.placeOrder': 'Place Order',
        'order.success': 'Order Placed Successfully!',
        'order.thankYou': 'Thank you for your order!',
        'order.orderNumber': 'Your order #',
        'order.hasBeenPlaced': 'has been placed successfully.',
        'order.orderSummary': 'Order Summary:',
        'order.pickup': 'Pickup:',
        'order.customer': 'Customer:',
        'order.total': 'Total:',
        'order.seeYouSoon': 'We\'ll have your coffee ready for pickup at the scheduled time. See you soon!',
        'order.great': 'Great!',
        'order.pickupToday': 'Today',
        'order.pickupTomorrow': 'Tomorrow',
        'order.customerLabel': 'Customer:',

        // Ingredients Section
        'ingredients.title': 'Premium Ingredients',
        'ingredients.subtitle': 'Fresh ingredients used in our signature drinks',
        'ingredients.coffeeBeans': 'Coffee Beans',
        'ingredients.freshMilk': 'Fresh Milk',
        'ingredients.whippedCream': 'Whipped Cream',
        'ingredients.syrups': 'Syrups',
        'ingredients.chocolate': 'Chocolate',
        'ingredients.vanilla': 'Vanilla',

        // Gallery Section
        'gallery.title': 'Gallery',
        'gallery.subtitle': 'Experience the beauty of our coffee creations',
        'gallery.latte.title': 'Latte',
        'gallery.latte.desc': 'Espresso with steamed milk and foam',
        'gallery.iced.title': 'Iced Coffee',
        'gallery.iced.desc': 'Chilled coffee with milk and ice',
        'gallery.frappuccino.title': 'Frappuccino',
        'gallery.frappuccino.desc': 'Blended coffee with whipped cream',
        'gallery.espresso.title': 'Espresso',
        'gallery.espresso.desc': 'Concentrated coffee shot',
        'gallery.americano.title': 'Americano',
        'gallery.americano.desc': 'Espresso with hot water',
        'gallery.affogato.title': 'Affogato',
        'gallery.affogato.desc': 'Espresso over vanilla ice cream',

        // Contact Section
        'contact.title': 'Contact Us',
        'contact.subtitle': 'Get in touch with us for any inquiries',
        'contact.sendMessage': 'Send Us a Message',
        'contact.name': 'Name',
        'contact.namePlaceholder': 'Your name',
        'contact.email': 'Email',
        'contact.emailPlaceholder': 'Your email',
        'contact.message': 'Message',
        'contact.messagePlaceholder': 'Your message',
        'contact.sendMessageBtn': 'Send Message',
        'contact.visitUs': 'Visit Us',
        'contact.address': 'Address',
        'contact.phone': 'Phone',
        'contact.emailLabel': 'Email',
        'contact.hours': 'Hours',

        // Modal
        'modal.coffeeDetails': 'Coffee Details',
        'modal.ingredients': 'Ingredients:',
        'modal.nutrition': 'Nutritional Info:',
        'modal.caffeine': 'Caffeine Content:',
        'modal.orderNow': 'Order Now',

        // Coffee Detail Ingredients
        'detail.latte.ingredients': 'Double shot espresso, Fresh steamed milk, Milk foam, Latte art',
        'detail.espresso.ingredients': 'Premium coffee beans, Filtered water',
        'detail.iced.ingredients': 'Cold brewed coffee, Fresh milk, Ice cubes, Optional sweetener',
        'detail.americano.ingredients': 'Double shot espresso, Hot filtered water',
        'detail.frappuccino.ingredients': 'Espresso, Ice, Milk, Whipped cream, Chocolate syrup, Chocolate chips',
        'detail.affogato.ingredients': 'Single shot espresso, Premium vanilla ice cream, Optional chocolate shavings',

        // Coffee Detail Nutrition
        'detail.latte.nutrition': 'Calories: 150 | Fat: 6g | Protein: 8g | Carbs: 15g',
        'detail.espresso.nutrition': 'Calories: 5 | Fat: 0g | Protein: 0g | Carbs: 1g',
        'detail.iced.nutrition': 'Calories: 80 | Fat: 2g | Protein: 4g | Carbs: 12g',
        'detail.americano.nutrition': 'Calories: 10 | Fat: 0g | Protein: 0g | Carbs: 2g',
        'detail.frappuccino.nutrition': 'Calories: 380 | Fat: 15g | Protein: 6g | Carbs: 55g',
        'detail.affogato.nutrition': 'Calories: 180 | Fat: 8g | Protein: 4g | Carbs: 22g',

        // Coffee Detail Caffeine
        'detail.latte.caffeine': 'Medium (150mg per serving)',
        'detail.espresso.caffeine': 'High (95mg per serving)',
        'detail.iced.caffeine': 'Medium (100mg per serving)',
        'detail.americano.caffeine': 'High (150mg per serving)',
        'detail.frappuccino.caffeine': 'Medium (120mg per serving)',
        'detail.affogato.caffeine': 'Medium (75mg per serving)',

        // Coffee Detail Modal Titles and Names
        'detail.latte.title': 'Latte',
        'detail.latte.description': 'Rich espresso with steamed milk and beautiful latte art. Smooth, creamy, and perfectly balanced.',
        'detail.espresso.title': 'Espresso',
        'detail.espresso.description': 'Pure, concentrated coffee shot with rich crema. For the true coffee connoisseur.',
        'detail.iced.title': 'Iced Coffee',
        'detail.iced.description': 'Refreshing cold brew with milk and ice. Perfect for hot summer days.',
        'detail.americano.title': 'Americano',
        'detail.americano.description': 'Espresso with hot water for a clean, bold flavor. Simple yet satisfying.',
        'detail.frappuccino.title': 'Frappuccino',
        'detail.frappuccino.description': 'Blended coffee drink with whipped cream and chocolate drizzle. A sweet treat!',
        'detail.affogato.title': 'Affogato',
        'detail.affogato.description': 'Espresso poured over vanilla ice cream. The perfect blend of hot and cold.',

        // Footer
        'footer.tagline': 'Premium Coffee & Tea',
        'footer.lectureBy': 'Lecture by: Ryvisan',
        'footer.studentName': 'Student: Khim Angelika',
        'footer.class': 'Class: SW8',
        'footer.yearSemester': 'Year 1 semester 2',
        'footer.subject': 'Subject ( Web development I )',
        'footer.finalExam': 'Final Exam 13. October. 2025'
    },
    km: {
        // Navigation
        'nav.home': 'ទំព័រដើម',
        'nav.about': 'អំពីយើង',
        'nav.menu': 'ម៉ឺនុយ',
        'nav.gallery': 'វិចិត្រសាល',
        'nav.contact': 'ទំនាក់ទំនង',
        'nav.language': 'English',

        // Hero Section
        'hero.title': 'សូមស្វាគមន៍មកកាន់ Coffee House',
        'hero.subtitle': 'កាហ្វេ ទឹកតែ និងភេសជ្ជៈដ៏ប្រណីត',
        'hero.viewMenu': 'មើលម៉ឺនុយ',
        'hero.contactUs': 'ទំនាក់ទំនងយើង',

        // About Section
        'about.title': 'អំពី Coffee House របស់យើង',
        'about.subtitle': 'យើងបម្រើកាហ្វេ និងទឹកតែដ៏ល្អបំផុតដែលធ្វើពីគ្រឿងផ្សំដ៏ប្រណីត។',
        'about.description': 'នៅ Coffee House យើងជឿជាក់លើគុណភាព និងភាពពិត។ បេរីស្តារប៉ាន់យើងដែលមានជំនាញបង្កើតភេសជ្ជៈនីមួយៗដោយការថែទាំ ដោយប្រើតែគ្រាប់កាហ្វេល្អបំផុត ទឹកដោះគោស្រស់ និងគ្រឿងផ្សំដ៏ប្រណីត។ ពីភេសជ្ជៈកាហ្វេ espresso បុរាណ ទៅទឹកតែពិសេស និងភេសជ្ជៈប្រឌិត យើងមានអ្វីមួយសម្រាប់អ្នកគ្រប់គ្នា។',
        'about.feature1.title': 'គ្រឿងផ្សំដ៏ប្រណីត',
        'about.feature1.desc': 'តែផលិតផលដែលមានគុណភាពល្អបំផុត',
        'about.feature2.title': 'បេរីស្តារប៉ាន់ជំនាញ',
        'about.feature2.desc': 'មានជំនាញក្នុងសិល្បៈកាហ្វេ',

        // Menu Section
        'menu.title': 'ម៉ឺនុយកាហ្វេរបស់យើង',
        'menu.subtitle': 'ភេសជ្ជៈកាហ្វេពិសេសដែលបង្កើតពីគ្រឿងផ្សំដ៏ប្រណីត',
        'coffee.viewDetails': 'មើលលម្អិត',

        // Coffee Items
        'coffee.latte.name': 'ឡាតេ',
        'coffee.latte.description': 'Espresso សម្បូរបស្រស់ជាមួយទឹកដោះគោចំហុយ និងសិល្បៈឡាតេស្អាត។ រលូន មានក្រែម និងមានតុល្យភាពល្អ។',
        'coffee.espresso.name': 'អេស្ព្រេស្សូ',
        'coffee.espresso.description': 'កាហ្វេប្រមូលពីរ៉ែសុទ្ធសាធ ដែលមានក្រែមសម្បូរ។ សម្រាប់អ្នកដែលជាអ្នកស្គាល់កាហ្វេពិត។',
        'coffee.iced.name': 'កាហ្វេទឹកកក',
        'coffee.iced.description': 'កាហ្វេត្រជាក់ស្រស់ជាមួយទឹកដោះគោ និងទឹកកក។ ល្អសម្រាប់ថ្ងៃក្តៅ។',
        'coffee.americano.name': 'អាមេរិកាណូ',
        'coffee.americano.description': 'Espresso ជាមួយទឹកក្តៅសម្រាប់រសជាតិស្អាត ហើយក្លាហាន។ សាមញ្ញប៉ុន្តែពេញចិត្ត។',
        'coffee.frappuccino.name': 'ហ្វ្រាប់ពុចចីណូ',
        'coffee.frappuccino.description': 'ភេសជ្ជៈកាហ្វេលាយជាមួយក្រែម និងសីរ៉ូផ្កាឈូក។ រីករាយផ្អែម!',
        'coffee.affogato.name': 'អាហ្វូហ្គាតូ',
        'coffee.affogato.description': 'Espresso ចាក់លើការ៉េមវ៉ានីឡា។ ការលាយដ៏ល្អបំផុតរវាងក្តៅ និងត្រជាក់។',

        // Order Modal
        'order.title': 'ដាក់បញ្ជាទិញ',
        'order.quantity': 'បរិមាណ',
        'order.name': 'ឈ្មោះរបស់អ្នក',
        'order.phone': 'លេខទូរស័ព្ទ',
        'order.notes': 'សេចក្តីណែនាំពិសេស (ជម្រើស)',
        'order.notesPlaceholder': 'ឧទាហរណ៍៖ ក្តៅពិសេស គ្មានស្ករជាដើម',
        'order.pickupDate': 'កាលបរិច្ឆេទទទួល',
        'order.pickupTime': 'ពេលវេលាទទួល',
        'order.today': 'ថ្ងៃនេះ',
        'order.tomorrow': 'ថ្ងៃស្អែក',
        'order.placeOrder': 'ដាក់បញ្ជាទិញ',
        'order.success': 'ដាក់បញ្ជាទិញបានជោគជ័យ!',
        'order.thankYou': 'សូមអរគុណសម្រាប់ការបញ្ជាទិញ!',
        'order.orderNumber': 'បញ្ជាទិញរបស់អ្នក #',
        'order.hasBeenPlaced': 'ត្រូវបានដាក់បញ្ជាទិញដោយជោគជ័យ។',
        'order.orderSummary': 'សរុបបញ្ជាទិញ៖',
        'order.pickup': 'ទទួល៖',
        'order.customer': 'អតិថិជន៖',
        'order.total': 'សរុប៖',
        'order.seeYouSoon': 'យើងនឹងរៀបចំកាហ្វេរបស់អ្នកសម្រាប់ទទួលនៅពេលវេលាដែលបានកំណត់។ ជួបគ្នាឆាប់!',
        'order.great': 'ល្អណាស់!',
        'order.pickupToday': 'ថ្ងៃនេះ',
        'order.pickupTomorrow': 'ថ្ងៃស្អែក',
        'order.customerLabel': 'អតិថិជន៖',

        // Ingredients Section
        'ingredients.title': 'គ្រឿងផ្សំដ៏ប្រណីត',
        'ingredients.subtitle': 'គ្រឿងផ្សំស្រស់ដែលប្រើក្នុងភេសជ្ជៈពិសេសរបស់យើង',
        'ingredients.coffeeBeans': 'គ្រាប់កាហ្វេ',
        'ingredients.freshMilk': 'ទឹកដោះគោស្រស់',
        'ingredients.whippedCream': 'ក្រែម',
        'ingredients.syrups': 'សីរ៉ូ',
        'ingredients.chocolate': 'សូកូឡា',
        'ingredients.vanilla': 'វ៉ានីឡា',

        // Gallery Section
        'gallery.title': 'វិចិត្រសាល',
        'gallery.subtitle': 'ជួបជាមួយភាពស្អាតនៃការបង្កើតកាហ្វេរបស់យើង',
        'gallery.latte.title': 'ឡាតេ',
        'gallery.latte.desc': 'Espresso ជាមួយទឹកដោះគោចំហុយ និងហ្វ័រ',
        'gallery.iced.title': 'កាហ្វេទឹកកក',
        'gallery.iced.desc': 'កាហ្វេត្រជាក់ជាមួយទឹកដោះគោ និងទឹកកក',
        'gallery.frappuccino.title': 'ហ្វ្រាប់ពុចចីណូ',
        'gallery.frappuccino.desc': 'កាហ្វេលាយជាមួយក្រែម',
        'gallery.espresso.title': 'អេស្ព្រេស្សូ',
        'gallery.espresso.desc': 'កាហ្វេប្រមូលពីរ៉ែ',
        'gallery.americano.title': 'អាមេរិកាណូ',
        'gallery.americano.desc': 'Espresso ជាមួយទឹកក្តៅ',
        'gallery.affogato.title': 'អាហ្វូហ្គាតូ',
        'gallery.affogato.desc': 'Espresso លើការ៉េមវ៉ានីឡា',

        // Contact Section
        'contact.title': 'ទំនាក់ទំនងយើង',
        'contact.subtitle': 'ទាក់ទងមកយើងបើមានសំណួរណាមួយ',
        'contact.sendMessage': 'ផ្ញើសារមកយើង',
        'contact.name': 'ឈ្មោះ',
        'contact.namePlaceholder': 'ឈ្មោះរបស់អ្នក',
        'contact.email': 'អ៊ីមែល',
        'contact.emailPlaceholder': 'អ៊ីមែលរបស់អ្នក',
        'contact.message': 'សារ',
        'contact.messagePlaceholder': 'សាររបស់អ្នក',
        'contact.sendMessageBtn': 'ផ្ញើសារ',
        'contact.visitUs': 'មកជួបយើង',
        'contact.address': 'អាសយដ្ឋាន',
        'contact.phone': 'ទូរស័ព្ទ',
        'contact.emailLabel': 'អ៊ីមែល',
        'contact.hours': 'ម៉ោងធ្វើការ',

        // Modal
        'modal.coffeeDetails': 'លម្អិតកាហ្វេ',
        'modal.ingredients': 'គ្រឿងផ្សំ៖',
        'modal.nutrition': 'ព័ត៌មានអាហារូបត្ថម្ភ៖',
        'modal.caffeine': 'មាតិកាកាហ្វេអ៊ីន៖',
        'modal.orderNow': 'ដាក់បញ្ជាទិញ',

        // Coffee Detail Ingredients
        'detail.latte.ingredients': 'Espresso ពីរស៊ុត ទឹកដោះគោចំហុយស្រស់ ហ្វ័រទឹកដោះគោ សិល្បៈឡាតេ',
        'detail.espresso.ingredients': 'គ្រាប់កាហ្វេដ៏ប្រណីត ទឹកស្អាត',
        'detail.iced.ingredients': 'កាហ្វេត្រជាក់ ទឹកដោះគោស្រស់ ទឹកកក ស្ករជម្រើស',
        'detail.americano.ingredients': 'Espresso ពីរស៊ុត ទឹកក្តៅស្អាត',
        'detail.frappuccino.ingredients': 'Espresso ទឹកកក ទឹកដោះគោ ក្រែមវ៉ាវ សីរ៉ូសូកូឡា បំណែកសូកូឡា',
        'detail.affogato.ingredients': 'Espresso មួយស៊ុត ការ៉េមវ៉ានីឡាប្រណីត បំណែកសូកូឡាជម្រើស',

        // Coffee Detail Nutrition
        'detail.latte.nutrition': 'កាឡូរី: 150 | ខ្លាញ់: 6ក្រាម | ប្រូតេអ៊ីន: 8ក្រាម | កាបូអ៊ីដ្រាត: 15ក្រាម',
        'detail.espresso.nutrition': 'កាឡូរី: 5 | ខ្លាញ់: 0ក្រាម | ប្រូតេអ៊ីន: 0ក្រាម | កាបូអ៊ីដ្រាត: 1ក្រាម',
        'detail.iced.nutrition': 'កាឡូរី: 80 | ខ្លាញ់: 2ក្រាម | ប្រូតេអ៊ីន: 4ក្រាម | កាបូអ៊ីដ្រាត: 12ក្រាម',
        'detail.americano.nutrition': 'កាឡូរី: 10 | ខ្លាញ់: 0ក្រាម | ប្រូតេអ៊ីន: 0ក្រាម | កាបូអ៊ីដ្រាត: 2ក្រាម',
        'detail.frappuccino.nutrition': 'កាឡូរី: 380 | ខ្លាញ់: 15ក្រាម | ប្រូតេអ៊ីន: 6ក្រាម | កាបូអ៊ីដ្រាត: 55ក្រាម',
        'detail.affogato.nutrition': 'កាឡូរី: 180 | ខ្លាញ់: 8ក្រាម | ប្រូតេអ៊ីន: 4ក្រាម | កាបូអ៊ីដ្រាត: 22ក្រាម',

        // Coffee Detail Caffeine
        'detail.latte.caffeine': 'មធ្យម (150មីលីក្រាមក្នុងមួយផ្តល់)',
        'detail.espresso.caffeine': 'ធំ (95មីលីក្រាមក្នុងមួយផ្តល់)',
        'detail.iced.caffeine': 'មធ្យម (100មីលីក្រាមក្នុងមួយផ្តល់)',
        'detail.americano.caffeine': 'ធំ (150មីលីក្រាមក្នុងមួយផ្តល់)',
        'detail.frappuccino.caffeine': 'មធ្យម (120មីលីក្រាមក្នុងមួយផ្តល់)',
        'detail.affogato.caffeine': 'មធ្យម (75មីលីក្រាមក្នុងមួយផ្តល់)',

        // Coffee Detail Modal Titles and Names
        'detail.latte.title': 'ឡាតេ',
        'detail.latte.description': 'Espresso សម្បូរបស្រស់ជាមួយទឹកដោះគោចំហុយ និងសិល្បៈឡាតេស្អាត។ រលូន មានក្រែម និងមានតុល្យភាពល្អ។',
        'detail.espresso.title': 'អេស្ព្រេស្សូ',
        'detail.espresso.description': 'កាហ្វេប្រមូលពីរ៉ែសុទ្ធសាធ ដែលមានក្រែមសម្បូរ។ សម្រាប់អ្នកដែលជាអ្នកស្គាល់កាហ្វេពិត។',
        'detail.iced.title': 'កាហ្វេទឹកកក',
        'detail.iced.description': 'កាហ្វេត្រជាក់ស្រស់ជាមួយទឹកដោះគោ និងទឹកកក។ ល្អសម្រាប់ថ្ងៃក្តៅ។',
        'detail.americano.title': 'អាមេរិកាណូ',
        'detail.americano.description': 'Espresso ជាមួយទឹកក្តៅសម្រាប់រសជាតិស្អាត ហើយក្លាហាន។ សាមញ្ញប៉ុន្តែពេញចិត្ត។',
        'detail.frappuccino.title': 'ហ្វ្រាប់ពុចចីណូ',
        'detail.frappuccino.description': 'ភេសជ្ជៈកាហ្វេលាយជាមួយក្រែម និងសីរ៉ូផ្កាឈូក។ រីករាយផ្អែម!',
        'detail.affogato.title': 'អាហ្វូហ្គាតូ',
        'detail.affogato.description': 'Espresso ចាក់លើការ៉េមវ៉ានីឡា។ ការលាយដ៏ល្អបំផុតរវាងក្តៅ និងត្រជាក់។',

        // Footer
        'footer.tagline': 'កាហ្វេ និងទឹកតែដ៏ប្រណីត',
        'footer.lectureBy': 'បង្រៀនដោយ: លោកគ្រូ រីវិសាន',
        'footer.studentName': 'ឈ្មេាះសិស្ស: ឃឹម អានហ្គ្សេលីកា',
        'footer.class': 'ថ្នាក់: SW8',
        'footer.yearSemester': 'ឆ្នាំទី 1 សមេស្តឺទី 2',
        'footer.subject': 'មុខវិជ្ជា ( អភិវឌ្ឍន៍គេហទំព័រ I )',
        'footer.finalExam': 'ប្រឡងចុងក្រោយ 13. តុលា. 2025'
    }
};

// Export translations for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = translations;
}
