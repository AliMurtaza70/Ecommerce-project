# Sonora: Sawal aur Jawab

Tareeqa: pehle sawal parho, apne alfaaz mein jawab do (zor se ya likh kar), phir neeche wala jawab dekho.

## Project ki buniyaad

**1. Is project mein backend ya database hai?**
Nahi. Yeh frontend-only app hai. Products `data/products.ts` se aate hain, cart browser mein save hota hai aur payment sirf demo hai.

**2. Single-page app ka matlab kya hai?**
Browser ek hi HTML file load karta hai. Page badalne par React screen ka content badalta hai, poora page reload nahi hota.

**3. `/products/:id` mein `:id` kya hai?**
Yeh badalne wala hissa hai. `/products/3` kholo to id 3 hai, aur DetailPage usi id wala product dikhata hai.

**4. `vercel.json` mein rewrite kyun hai?**
`/checkout` par refresh karne se server us naam ki file dhoondta hai jo hoti hi nahi. Rewrite har path par `index.html` bhejta hai, phir React Router sahi page dikhata hai.

## Cart

**5. `CartProvider` poori app ke bahar kyun laga hai?**
Taake navbar, product card, drawer aur checkout sab ek hi cart use kar sakein, props neeche neeche pass kiye baghair.

**6. Same product dobara add karne par nayi row kyun nahi banti?**
`addItem` pehle `id` check karta hai. Product mojood ho to quantity barhti hai, warna naya item add hota hai.

**7. `item.quantity++` kyun nahi likha?**
React ko nayi value chahiye taake usay pata chale ke state badli hai. Is liye `map` nayi array banata hai aur `{ ...item }` item ki copy.

**8. Item remove kaise hota hai?**
`filter` ek nayi array banata hai jis mein us `id` wale ke ilawa sab items hote hain.

**9. `Math.max(quantity, 1)` kya karta hai?**
Quantity ko 1 se neeche nahi jane deta. Item hatane ke liye `removeItem` alag hai.

**10. Refresh ke baad cart kaise bachta hai?**
`useEffect` items badalne par `localStorage` mein save karta hai, aur `loadCart` app shuru hote waqt wapas parhta hai.

**11. `JSON.stringify` aur `JSON.parse` kyun?**
`localStorage` sirf string rakhta hai. `stringify` array ko string banata hai, `parse` wapas array.

**12. `loadCart` mein `try/catch` kyun hai?**
Agar saved data kharab ho to `JSON.parse` error deta hai. `catch` khali cart return karta hai taake site crash na ho.

**13. `useState(loadCart)` aur `useState(loadCart())` mein farq?**
Pehle mein React function ko sirf pehli dafa chalata hai. Doosre mein woh har render par chalta hai, chahe result use na ho.

**14. `onClick={clearCart()}` likhne se kya hoga?**
Function click par nahi, render ke waqt hi chal jayega. Woh state badalta hai, jis se phir render hota hai, aur yeh chakkar React error tak le ja sakta hai. Sahi tareeqa `onClick={clearCart}` hai.

## Pages aur features

**15. Filter URL mein kyun rakha hai (`?type=earbuds`)?**
Navbar ka link seedha filter laga sakta hai, aur woh link share ya refresh karne par bhi filter rehta hai.

**16. `key={product.id}` kyun zaroori hai?**
React list ke har item ko is se pehchanta hai, taake filter badalne par sahi card update ho.

**17. Checkout form mein `event.preventDefault()` kya karta hai?**
Browser ko form submit par page reload karne se rokta hai.

**18. Form ki ghaltiyan kaise pakri jati hain?**
`getError` har field check karta hai: khali to nahi, email ka format, aur phone mein kam az kam 7 digits. Koi error ho to order nahi jata.

**19. Free shipping kab hoti hai?**
Subtotal $200 ya zyada ho to shipping 0, warna $10.

**20. Scroll story kaise kaam karti hai?**
Desktop par section 3 screen jitna lamba hai aur andar ka content `sticky` rehta hai. Scroll progress (0 se 1) se pata chalta hai ke kaunsa step dikhana hai.

**21. Phone ya reduced motion par kya hota hai?**
Teeno steps seedhe ek ke neeche ek dikhte hain, pinned animation nahi chalti.

## Client ya interview wale sawal

**22. Is store ko asli banane ke liye kya chahiye?**
Products aur orders ke liye backend aur database, asli payment service, aur server par price aur form ki dobara checking. Browser wale data par bharosa nahi kar sakte.

**23. AI ki madad li hai to project kaise samjhaoge?**
Sach batao, phir ek flow samjhao: Quick add, `addItem`, state update, screen re-render, `localStorage` mein save.
