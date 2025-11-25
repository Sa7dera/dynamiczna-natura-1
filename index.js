const book = {

    title: 'JavaScript dla początkujących',

    pages: 350

};



book.author = 'Jan Kowalski';

book.price = 49.99;

delete book.pages;

book.title = 'JavaScript dla zaawansowanych';

//1. tytul, cena, autor
//2. nie mozemy zmienic przypisania zmiennej ale mozemy modyfikowac zawartosc obieku
//3. poniewaz deklarujemy tylko zmienne a pozniej wartosc w nawiasie