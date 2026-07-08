## arithmatic
def add(x,y): return x + y
def subtract(x,y): return x-y
def multiply(x,y): return x* y
def divide (x,y): return x/ y if y != 0 else 'Error: Div by 0'
def power(x,y): return x ** y
def moduls(x,y): return x % y

##the main function

def main():
    while True:
        print("n/ +.add -.sub *.mul /.div **.pow %.mod 5.Exist")
        choice =input("choice:  ")
        if choice == '5': break

## safty check and input

        if choice in ('+','-','*','/','**','%'):
           try:
                n1, n2 = int(input('N1:  ')), int(input('N2:  '))
                ops={ '+': add, '-':subtract, '*':multiply, '/':divide , '**':power, '%':power}
                print('Result' , ops[choice](n1 , n2))

           except ValueError: print('invalid number')
        else: print('ivalid choice')

if __name__==  "__main__":
    main()

                
