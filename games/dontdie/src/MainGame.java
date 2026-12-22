
import java.awt.BasicStroke;
import java.awt.Color;
import java.awt.Dimension;
import java.awt.Font;

import javax.imageio.ImageIO;
import javax.swing.*;
import java.awt.Graphics;
import java.awt.Graphics2D;
import java.awt.Image;
import java.awt.Point;
import java.awt.Rectangle;
import java.awt.RenderingHints;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.awt.event.KeyEvent;
import java.awt.event.KeyListener;
import java.awt.event.MouseAdapter;
import java.awt.event.MouseEvent;
import java.awt.image.BufferedImage;
import java.io.IOException;




// Web version of the 2023 game: see games/dontdie/README.md for what differs from the original
public class MainGame extends JFrame implements KeyListener, ActionListener {
    public static void main(String[] args) {
        new MainGame().setup();
    }


    enum GS {
        TITLE,
        PLAYING,
        HIT,
        WIN,
        END
    }


    GS gamestate = GS.TITLE;
    final static int SCRW = 1300, SCRH = 800;
    DrawingPanel dp = new DrawingPanel();
    Rectangle person = new Rectangle(new Point(80, 80));
    Color personColor = Color.BLUE;
    Color pink = new Color(242, 196, 229);
    Color blue = new Color(167, 199, 231);
    Color darkBlue = new Color(61, 66, 107);
    Color darkPink = new Color(209, 148, 192);
    Color green = new Color(182, 221, 123);
    int won = 0, trial = 0, laneChosen = 0, safe = 0;
    boolean driving = false;
    int[] standLocations = {217, 367, 517, 667};
    Timer t = new Timer(16, this); // only runs while the cars are driving
    long driveStart = 0;
    int carx = SCRW;
    Font big = new Font("Monospaced", Font.BOLD, 140), small = new Font("Monospaced", Font.BOLD, 50), smaller = new Font("Monospaced", Font.BOLD, 30), bigger = new Font("Monospaced", Font.BOLD, 300);
   
    String name = "";
    int game = 0; // numbers the games on the leaderboard
    Image background, winBackground;
    BufferedImage road;


    Winner[] leaderboardWinners = {new Winner(), new Winner(), new Winner(), new Winner(), new Winner()};


    boolean winner = false;

    static BufferedImage loadImage(String filename) {
        BufferedImage img = null;
        try {
            img = ImageIO.read(MainGame.class.getResource("/" + filename));
        } catch (IOException e) {
            System.out.println(e.toString());
            JOptionPane.showMessageDialog(null, "An image failed to load: " + filename, "ERROR",
                    JOptionPane.ERROR_MESSAGE);
        }

        return img;
    }


    void setup() {
        background = ready(loadImage("background.png"));
        winBackground = ready(loadImage("winbackground.png"));
        drawRoad();

        this.add(dp);
        this.addKeyListener(this);
        dp.addMouseListener(new MouseAdapter() {
            public void mousePressed(MouseEvent e) { tap(e.getY()); }
        });
        this.setTitle("Don't Die");
        this.setUndecorated(true); // no title bar in the browser
        this.pack();
        this.setLocation(0, 0);
        this.setVisible(true);
    }


    // Images in the screen's own format, which draw much faster
    static BufferedImage ready(BufferedImage img) {
        BufferedImage copy = new BufferedImage(SCRW, SCRH, BufferedImage.TYPE_INT_RGB);
        Graphics2D g2 = copy.createGraphics();
        g2.drawImage(img, 0, 0, null);
        g2.dispose();
        return copy;
    }

    // The road never changes, so it is only drawn once
    void drawRoad() {
        road = new BufferedImage(SCRW, SCRH, BufferedImage.TYPE_INT_RGB);
        Graphics2D g2 = road.createGraphics();
        g2.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON);
        g2.setColor(new Color(182,221,123));
        g2.fillRect(0, 0, SCRW, SCRH);
        g2.setFont(big);
        g2.setColor(Color.white);
        g2.drawString("Pick a lane >:(", 10, 150);


        for(int i = 0; i < 4; i++) {
            g2.setColor(Color.black);
            g2.fillRect(0, i*150+200, SCRW, 125);


            g2.setColor(Color.yellow);
            g2.fillRect(100, i*150+257, 100, 10);
            g2.fillRect(400, i*150+257, 100, 10);
            g2.fillRect(700,i*150+257, 100, 10);
            g2.fillRect(1000,i*150+257, 100, 10);
           
           
        }
        g2.dispose();
    }

    void drive() {
        carx = (int) (SCRW - (System.currentTimeMillis() - driveStart) * 1.1);

        if(carx <= -150) {
            t.stop();
            trial++;
            driving = false;
            carx = SCRW;
            if(laneChosen != safe) gamestate = GS.HIT;
            else win();
        }
    }

    void start() {
        safe = (int) (Math.random() * 4);
        driving = true;
        carx = SCRW;
        driveStart = System.currentTimeMillis();
        t.start();
    }

    // Space, or a tap anywhere outside the road
    void next() {
        if(gamestate == GS.PLAYING) start();
        else if(gamestate == GS.TITLE) gamestate = GS.PLAYING;
        else if(gamestate == GS.WIN || gamestate == GS.HIT) {
            if(trial == 3) {
                game++;
                name = "Game " + game;
                gamestate = GS.END;
                updateLeaderboard();
            }
            else gamestate = GS.PLAYING;
        }
        else {
            trial = 0;
            won = 0;
            laneChosen = 0;
            winner = false;
            gamestate = GS.TITLE;
        }
    }

    // Tapping a lane picks it and starts the cars
    void tap(int y) {
        if(driving) return;
        if(gamestate == GS.PLAYING) {
            if(y < 190) return;
            laneChosen = Math.min(3, (y - 187) / 150);
        }
        next();
        repaint();
    }

    void win() {
       won++;
       gamestate = GS.WIN;
    }



    int getEarned() {
        int earned = 0;


        if(won == 0) earned = 0;
        else if(won == 1) earned = 2;
        else if(won == 2) earned = 4;
        else earned = 10;


        return earned;
    }


    


    void updateLeaderboard() {
        Winner temp = new Winner();
        for(int i = 0; i < leaderboardWinners.length; i++) {
               
            Winner w = leaderboardWinners[i];
            if(getEarned() > w.getScore() && !winner) {
                temp = leaderboardWinners[i];
                leaderboardWinners[i] = new Winner(name, getEarned());
                winner = true;
               
            }
            else if(winner) {
                leaderboardWinners[i] = temp;
                temp = w;
            }
           
        }
    }


    class DrawingPanel extends JPanel {
        DrawingPanel() {
            this.setPreferredSize(new Dimension(SCRW, SCRH));
            this.setBackground(new Color(182,221,123));
        }


        public void paintComponent(Graphics g) {
            super.paintComponent(g);
            Graphics2D g2 = (Graphics2D) g;
            g2.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
            g2.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON);




            if(gamestate == GS.TITLE) {

                g2.drawImage(background, 0, 0, null);


               
               


            }


           
            if(gamestate == GS.PLAYING || gamestate == GS.HIT || gamestate == GS.WIN) {
                g2.drawImage(road, 0, 0, null);
                g2.setColor(blue);
                g2.fillOval(265, standLocations[laneChosen], person.x, person.y);


                for(int i = 0; i < 4; i ++) {
                    if(driving && i != safe) {
                        g2.setColor(new Color(248,162,30));
                        g2.fillRect(carx, i*150+207, 150, 110);
                    }
                }
            }


            if(gamestate == GS.HIT || gamestate == GS.WIN) {
                String outcome = "";
                if(gamestate == GS.HIT) outcome = "YOU DIED";
                else outcome = "YOU WON!";


                g2.setColor(new Color(0,0,0,190));
                g2.fillRoundRect(100, 100, 1100, 600, 100, 100);
                g2.setColor(Color.black);
                g2.setStroke(new BasicStroke(5));
                g2.drawRoundRect(100, 100, 1100, 600, 100, 100);


                g2.setColor(Color.white);
                g2.setFont(big);
                g2.drawString(outcome, 300,300);
                g2.setFont(smaller);
                g2.setColor(Color.white);
                g2.drawString("Pennies", 200, 360);
                g2.drawString("accumulated:", 200, 395);


                g2.setFont(bigger);
                g2.setColor(new Color(182,221,123));
                g2.drawString("" + getEarned(), 200, 610);
                g2.fillRoundRect(700, 400, 400, 200, 100, 100);
                g2.setColor(new Color(182,221,123).darker());
                g2.drawRoundRect(700, 400, 400, 200, 100, 100);


                g2.setFont(small);
                g2.drawString("Next: ", 790, 480);
                g2.drawString((trial == 3) ? "Results" : "Trial " + (trial + 1), 790, 540);
            }
           
            if(gamestate == GS.END) {

                g2.drawImage(winBackground, 0, 0, null);


                g2.setColor(new Color(0,0,0,190));
                g2.fillRoundRect(110,240, 470, 70, 50, 50);

                g2.setFont(small);
                g2.setColor(Color.white);
                g2.drawString("Pennies Earned: ", 120, 290);

                g2.setFont(bigger);
                g2.setColor(new Color(248,162,30));
                g2.drawString("" + getEarned(), 255, 530);
               
                g2.setFont(small);
                g2.setColor(new Color(0,0,0,190));
                g2.fillRoundRect(680, 240, 500, 285, 100, 100);
                g2.setColor(Color.white);
                g2.drawString("Leaderboard", 750, 290);

                g2.setFont(smaller);
                for(int i = 0; i < leaderboardWinners.length; i++) {
                    g2.drawString("" + leaderboardWinners[i].getName(), 700, i*40+340);
                    g2.drawString("" + leaderboardWinners[i].getScore() + " Pennies", 1000, i*40+340);
                }

            }
        }
    }




    @Override
    public void keyTyped(KeyEvent e) {}
    public void keyReleased(KeyEvent e) {}


    public void keyPressed(KeyEvent e) {
        if(driving) return;
        int key = e.getKeyCode();
        if(gamestate == GS.PLAYING) {
            if((key == 'W' || key == KeyEvent.VK_UP) && laneChosen > 0) laneChosen--;
            if((key == 'S' || key == KeyEvent.VK_DOWN) && laneChosen < 3) laneChosen++;
        }
        if(key == ' ') next();
        repaint();
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        drive();
        repaint();
    }


   
}



