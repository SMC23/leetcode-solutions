class Solution {
    public boolean isPalindrome(int x) {
        if (x < 0 || x % 10 == 0 && x != 0) {
            return false;
        }
        
        int original = x;
        int invertido = 0;

        while (x > 0) {
            int ultimo = x % 10; // tomar simpre el ultimo
            invertido = (invertido * 10) + ultimo;
            x = x / 10; // tomar los primeros digitos pero enteros , se va corriendo la coma
        }

        return original == invertido;
    }

}
