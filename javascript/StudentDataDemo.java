//Q.1 Interface bank account banao jisme deposit()aur withdraw()metohds ho?  
/*interface BankAccount {
    void deposit(double amount);
    void withdraw(double amount);}
class SBIAccount implements BankAccount {
    double balance = 1000;
    public void deposit(double amount) {
        balance += amount;
        System.out.println("Deposited: " + amount);
        System.out.println("Balance: " + balance);}
    public void withdraw(double amount) {
        balance -= amount;
        System.out.println("Withdrawn: " + amount);
        System.out.println("Balance: " + balance);}}
public class BankAccountDemo {
    public static void main(String[] args) {
        SBIAccount acc = new SBIAccount();
        acc.deposit(500);
        acc.withdraw(200);
    }}*/

//Q.2 Interface payment banao aur UPI,CreditCard or DebitCard payment classes implement karo?
/*interface Payment {
    void pay(double amount);}
class UPI implements Payment {
    @Override
    public void pay(double amount) {
        System.out.println("Paid " + amount + " using UPI");}}
class CreditCard implements Payment {
    @Override
    public void pay(double amount) {
        System.out.println("Paid " + amount + " using Credit Card");}}
class DebitCard implements Payment {
    @Override
    public void pay(double amount) {
        System.out.println("Paid " + amount + " using Debit Card");}}
public class PaymentDemo {
    public static void main(String[] args) {
        Payment p1 = new UPI();
        Payment p2 = new CreditCard();
        Payment p3 = new DebitCard();
        p1.pay(1000);
        p2.pay(2000);
        p3.pay(1500);
    }}*/

//Q.3 Interface calculator banao jisme add,subtract,multiply and divide methods ho?
/*interface Calculator {
    void add(int a, int b);
    void subtract(int a, int b);
    void multiply(int a, int b);
    void divide(int a, int b);}
class MyCalculator implements Calculator {
    @Override
    public void add(int a, int b) {
        System.out.println("Addition = " + (a + b));}
    @Override
    public void subtract(int a, int b) {
        System.out.println("Subtraction = " + (a - b));}
    @Override
    public void multiply(int a, int b) {
        System.out.println("Multiplication = " + (a * b));}
    @Override
    public void divide(int a, int b) {
        System.out.println("Division = " + (a / b));}}
public class CalculatorDemo {
    public static void main(String[] args) {
        MyCalculator c = new MyCalculator();
        c.add(10, 5);
        c.subtract(10, 5);
        c.multiply(10, 5);
        c.divide(10, 5);
    }}*/

//Q.4 Interface RemoteControl banao aur TV and AC classes mai implement karo?
/*interface RemoteControl {
    void turnOn();
    void turnOff();}
class TV implements RemoteControl {
    @Override
    public void turnOn() {
        System.out.println("TV is ON");}
    @Override
    public void turnOff() {
        System.out.println("TV is OFF");}}
class AC implements RemoteControl {
    @Override
    public void turnOn() {
        System.out.println("AC is ON");}
    @Override
    public void turnOff() {
        System.out.println("AC is OFF");}}
public class RemoteControlDemo {
    public static void main(String[] args) {
        TV tv = new TV();
        AC ac = new AC();
        tv.turnOn();
        tv.turnOff();
        ac.turnOn();
        ac.turnOff();
    }}*/

//Q.5 Interface Playable banao aur MusicPlayer and VideoPlayer classes mai implement karo?
/*interface Playable {
    void play();}
class MusicPlayer implements Playable {
    @Override
    public void play() {
        System.out.println("Playing Music...");}}
class VideoPlayer implements Playable {
    @Override
    public void play() {
        System.out.println("Playing Video...");}}
public class PlayableDemo {
    public static void main(String[] args) {
        Playable p1 = new MusicPlayer();
        Playable p2 = new VideoPlayer();
        p1.play();
        p2.play();
    }}*/

//Q.6 Interface StudentData banao aur student details display karo?
/*interface StudentData {
    void displayDetails();}
class Student implements StudentData {
    String name;
    int rollNo;
    Student(String name, int rollNo) {
        this.name = name;
        this.rollNo = rollNo;}
    @Override
    public void displayDetails() {
        System.out.println("Name: " + name);
        System.out.println("Roll No: " + rollNo);}}
public class StudentDataDemo {
    public static void main(String[] args) {
        Student s = new Student("Kinit", 101);
        s.displayDetails();
    }}*/