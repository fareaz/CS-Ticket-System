1.What is JSX, and why is it used?
answer:JSX হলো JavaScript-এর একটি এক্সটেনশন, যা React-এ HTML-এর মতো কোড লিখতে দেয়। এতে UI কোড সহজে বোঝা যায় এবং ভেতরে ভেতরে এটি React.createElement এ রূপান্তরিত হয়।

2.What is the difference between State and Props?
answer:Props => বাইরের ডেটা, ডেটা শুধু পড়া যায়, ডেটা পরিবর্তন করা যায় না।
        State => ভেতরের ডেটা, ডেটা পরিবর্তনযোগ্য,ডেটা কম্পোনেন্ট নিয়ন্ত্রণ করে।


3.What is the useState hook, and how does it work?
answer:useState হলো React-এর একটি hook, যা কম্পোনেন্টে ভেতরের ডেটা state রাখে এবং সেটি পরিবর্তন করলে কম্পোনেন্টকে আবার রেন্ডার করে।


4.How can you share state between components in React?
answer:state শেয়ার করতে সেটি parent বা global store-এ রাখতে হয় এবং child কম্পোনেন্টকে props বা context দিয়ে দিতে হয়।


5.How is event handling done in React?
answer:React-এ ইভেন্ট হ্যান্ডলিং করতে camelCase নাম ব্যবহার করা হয় (like-onClick) এবং সরাসরি ফাংশন পাস করা হয়



live link : https://majestic-starburst-31f86b.netlify.app/