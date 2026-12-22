/*
 * Slider
 * Arielle Tetelbaum
 * 2023/01/28 - original game: three maps, moving the ball, reaching the end block
 * 2026/12/22 - added a title screen, level list, move counter, win screen and touch controls
 */

import java.awt.AlphaComposite;
import java.awt.BasicStroke;
import java.awt.Color;
import java.awt.Dimension;
import java.awt.Font;
import java.awt.Graphics;
import java.awt.Graphics2D;
import java.awt.Image;
import java.awt.Rectangle;
import java.awt.RenderingHints;
import java.awt.event.KeyAdapter;
import java.awt.event.KeyEvent;
import java.awt.event.MouseAdapter;
import java.awt.event.MouseEvent;
import java.awt.geom.Path2D;
import java.awt.image.BufferedImage;
import java.io.IOException;

import javax.imageio.ImageIO;
import javax.swing.JFrame;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

public class Slider {

	public static void main(String[] args) {
		new Slider().runGame();
	}

	//22 pixels for each square, 17 across and 32 down, with a bar for the level and moves on top
	final static int SIZE = 22;
	final static int mapH = 32;
	final static int mapW = 17;
	final static int BAR = 56;
	final static int WINW = mapW * SIZE;
	final static int WINH = mapH * SIZE + BAR;
	//everything is drawn at double size so it stays sharp on phones
	final static int SCALE = 2;

	int[][] map1 = {{0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0},
					{1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0},
					{0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0},
					{0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0},
					{0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0},
					{0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0},
					{0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1},
					{1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0},
					{1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1},
					{0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1},
			};
	int[][] map2 = {{0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0},
					{0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0},
					{0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0},
					{0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1},
					{0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0},
					{0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0},
					{0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0},
					{0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0},
			};
	
	int[][] map3 = {{0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0},
					{0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0},
					{0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0},
					{1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0},
					{0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1},
					{0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0},
					{0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0},
					{0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0},
					{1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1},
					{0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0},
			};

	//a set of colours for each map: background, walls, ball, and a dark shade for text
	final static Color[] BACK = {new Color(213, 237, 214), new Color(209, 207, 226), new Color(254, 201, 201)};
	final static Color[] WALL = {new Color(62, 160, 85), new Color(155, 109, 198), new Color(249, 102, 94)};
	final static Color[] BALL = {new Color(240, 144, 144), new Color(240, 144, 144), new Color(171, 219, 236)};
	final static Color[] DARK = {new Color(28, 80, 42), new Color(70, 42, 98), new Color(120, 32, 30)};
	final static Color END = new Color(126, 196, 207);

	//each level: map, start x, start y, end x, end y, fewest moves it can be solved in
	final static int[][] LEVELS = {
			{0, 1, 30, 15, 30, 19},
			{0, 1, 30, 15, 1, 25},
			{1, 8, 30, 4, 22, 8},
			{1, 8, 30, 13, 25, 18},
			{1, 8, 30, 15, 1, 16},
			{2, 8, 1, 4, 12, 21},
			{2, 8, 30, 15, 1, 34},
	};
	final static String[] CHEERS = {
			"Great job! Ready for a harder one?",
			"Wow... that took so long. Let's try another map.",
			"That one was easy. Wanna try a hard one?",
			"Nice! Do you still want to continue?",
			"Damnnn, took a bit. Next map?",
			"Nice! One more to go.",
			"You finished every level!",
	};

	//screens
	final static int HOME = 0, PLAYING = 1, WIN = 2;

	BufferedImage frame = new BufferedImage(WINW * SCALE, WINH * SCALE, BufferedImage.TYPE_INT_RGB);
	//the window only redraws when something has changed
	JPanel canvas = new JPanel() {
		public void paintComponent(Graphics screen) {
			synchronized (frame) {
				screen.drawImage(frame, 0, 0, null);
			}
		}
	};
	BufferedImage board; //the current map, drawn once per level
	Graphics2D g;
	Image logo;
	PlayerBall player = new PlayerBall();

	int screen = HOME;
	int lvl = 0;
	int moves = 0;
	boolean[] done = new boolean[LEVELS.length];
	String note = ""; //small message shown over the board
	double ballX, ballY; //where the ball is drawn while it slides
	float ballFade = 1;

	//what the player wants to do next, filled in by the keyboard, mouse or touch
	volatile int wantAxis = -1, wantDir = 0;
	volatile int tapX = -1, tapY = -1;

	//buttons
	Rectangle[] tiles = new Rectangle[LEVELS.length];
	Rectangle toLevels = new Rectangle(10, 10, 36, 36);
	Rectangle restart = new Rectangle(WINW - 46, 10, 36, 36);
	Rectangle next = new Rectangle(52, 418, 270, 50);
	Rectangle replay = new Rectangle(52, 480, 130, 44);
	Rectangle levels = new Rectangle(192, 480, 130, 44);

	//SETUP-------------------------------------------------------------------------------------------------------------------------------------------------
	Slider() {
		g = frame.createGraphics();
		g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
		g.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON);
		g.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BILINEAR);
		g.scale(SCALE, SCALE);
		try {
			logo = ImageIO.read(Slider.class.getResource("/logo.png"));
		} catch (IOException e) {
			System.err.println("Logo failed to load");
		}

		//level tiles, one row for each map
		int[] inRow = {2, 3, 2};
		int n = 0;
		for (int m = 0; m < 3; m++) {
			for (int i = 0; i < inRow[m]; i++) tiles[n++] = new Rectangle(118 + i * 82, 200 + m * 180 + 44, 72, 72);
		}

		drawGraphics();
		canvas.setPreferredSize(new Dimension(WINW * SCALE, WINH * SCALE));
		canvas.setFocusable(true);
		listen();
		SwingUtilities.invokeLater(new Runnable() {
			public void run() {
				JFrame window = new JFrame("Slider");
				window.setUndecorated(true); //no title bar in the browser
				window.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
				window.setContentPane(canvas);
				window.pack();
				window.setLocation(0, 0);
				window.setVisible(true);
				canvas.requestFocusInWindow();
			}
		});
	}

	//keyboard, and mouse or finger: a swipe moves the ball, a tap presses a button
	void listen() {
		canvas.addKeyListener(new KeyAdapter() {
			public void keyPressed(KeyEvent e) {
				int k = e.getKeyCode();
				if (k == 'A' || k == KeyEvent.VK_LEFT) want(0, -1);
				if (k == 'W' || k == KeyEvent.VK_UP) want(1, -1);
				if (k == 'D' || k == KeyEvent.VK_RIGHT) want(0, 1);
				if (k == 'S' || k == KeyEvent.VK_DOWN) want(1, 1);
			}
		});
		MouseAdapter pointer = new MouseAdapter() {
			int px, py;
			boolean swiped;
			public void mousePressed(MouseEvent e) {
				px = e.getX(); py = e.getY();
				swiped = false;
			}
			public void mouseDragged(MouseEvent e) {
				int dx = e.getX() - px, dy = e.getY() - py;
				if (swiped || Math.max(Math.abs(dx), Math.abs(dy)) < 18 * SCALE) return;
				swiped = true;
				if (Math.abs(dx) > Math.abs(dy)) want(0, dx > 0 ? 1 : -1);
				else want(1, dy > 0 ? 1 : -1);
			}
			public void mouseReleased(MouseEvent e) {
				if (swiped) return;
				tapX = e.getX() / SCALE;
				tapY = e.getY() / SCALE;
			}
		};
		canvas.addMouseListener(pointer);
		canvas.addMouseMotionListener(pointer);
	}

	void want(int axis, int dir) {
		wantDir = dir;
		wantAxis = axis;
	}

	//Game run---------------------------------------------------------------------------------------------------------------
	void runGame() {
		while (true) {
			//main game loop
			if (tapX >= 0) {
				int x = tapX, y = tapY;
				tapX = -1;
				tap(x, y);
				drawGraphics();
			}
			if (wantAxis >= 0) {
				int axis = wantAxis, dir = wantDir;
				wantAxis = -1;
				if (screen == PLAYING) {
					movePlayer(axis, dir);
					checkEndPoint();
					drawGraphics();
				}
			}
			sleep(8);
		}
	}

	void tap(int x, int y) {
		if (screen == HOME) {
			for (int i = 0; i < tiles.length; i++) if (tiles[i].contains(x, y)) startLevel(i);
		}
		else if (screen == PLAYING) {
			if (toLevels.contains(x, y)) screen = HOME;
			if (restart.contains(x, y)) startLevel(lvl);
		}
		else if (screen == WIN) {
			boolean last = lvl == LEVELS.length - 1;
			if (next.contains(x, y)) {
				if (last) screen = HOME;
				else startLevel(lvl + 1);
			}
			else if (replay.contains(x, y) || last && levels.contains(x, y)) startLevel(lvl);
			else if (levels.contains(x, y)) screen = HOME;
		}
	}

	void startLevel(int level) {
		lvl = level;
		screen = PLAYING;
		moves = 0;
		note = (level == 0 && !done[0]) ? "Swipe or press an arrow key" : "";
		wantAxis = -1;
		player.c = BALL[LEVELS[lvl][0]];
		toStart();
		drawBoard();
	}

	void toStart() {
		player.x = LEVELS[lvl][1];
		player.y = LEVELS[lvl][2];
		ballX = player.x;
		ballY = player.y;
		ballFade = 1;
	}

	int[][] map() {
		return LEVELS[lvl][0] == 0 ? map1 : LEVELS[lvl][0] == 1 ? map2 : map3;
	}

	//MOVING THE BALL---------------------------------------------------------------------------------------------------------------------------------------
	//the ball slides until the next square is a wall, or off the edge of the screen
	void movePlayer(int axis, int dir) {
		int dx = axis == 0 ? dir : 0, dy = axis == 1 ? dir : 0;
		int x = player.x, y = player.y;
		boolean out = false;
		while (true) {
			int nx = x + dx, ny = y + dy;
			if (nx < 0 || nx >= mapW || ny < 0 || ny >= mapH) { out = true; break; }
			if (map()[nx][ny] == 1) break;
			x = nx; y = ny;
		}
		if (!out && x == player.x && y == player.y) return; //already against a wall
		moves++;
		note = "";
		slide(x + (out ? dx * 2 : 0), y + (out ? dy * 2 : 0), out);
		player.x = x;
		player.y = y;
		if (out) {
			//Reset if ball goes out of bounds
			toStart();
			moves = 0;
			note = "Off the edge! Back to the start.";
			wantAxis = -1;
		}
	}

	void slide(double toX, double toY, boolean out) {
		double fromX = ballX, fromY = ballY;
		double length = Math.abs(toX - fromX) + Math.abs(toY - fromY);
		double time = 40 + length * 14;
		long start = System.currentTimeMillis();
		double p = 0;
		while (p < 1) {
			p = Math.min(1, (System.currentTimeMillis() - start) / time);
			ballX = fromX + (toX - fromX) * p;
			ballY = fromY + (toY - fromY) * p;
			if (out) ballFade = (float) Math.min(1, (1 - p) * length / 2);
			drawGraphics();
			sleep(10);
		}
	}

	//Method if ball reaches endpoint--------------------------------------------------------------------------------------------
	void checkEndPoint() {
		if (player.x == LEVELS[lvl][3] && player.y == LEVELS[lvl][4]) {
			done[lvl] = true;
			sleep(250);
			screen = WIN;
			tapX = -1;
		}
	}

	//draw all graphics---------------------------------------------------------------------------------------------------------
	void drawGraphics() {
		synchronized (frame) {
			if (screen == HOME) drawHome();
			else {
				drawGame();
				if (screen == WIN) drawWin();
			}
		}
		canvas.repaint();
	}

	void drawHome() {
		g.setColor(BACK[0]);
		g.fillRect(0, 0, WINW, WINH);
		g.drawImage(logo, 28, 54, 300, 300 * logo.getHeight(null) / logo.getWidth(null), null);
		for (int m = 0; m < 3; m++) {
			int y = 200 + m * 180;
			g.setColor(m == 0 ? mix(BACK[0], WALL[0], 0.14) : BACK[m]);
			g.fillRect(0, y, WINW, 160);
			g.setColor(DARK[m]);
			text("Map " + (m + 1), 20, 26, y + 87, false);
		}
		for (int i = 0; i < tiles.length; i++) {
			int m = LEVELS[i][0];
			Rectangle r = tiles[i];
			g.setColor(WALL[m]);
			g.fillRect(r.x, r.y, r.width, r.height);
			g.setColor(Color.WHITE);
			text("" + (i + 1), 32, r.x + r.width / 2, r.y + 48, true);
			if (done[i]) {
				//a finished level gets the ball
				g.setColor(Color.WHITE);
				g.fillOval(r.x + r.width - 15, r.y - 11, 26, 26);
				g.setColor(BALL[m]);
				g.fillOval(r.x + r.width - 12, r.y - 8, 20, 20);
			}
		}
	}

	//walls and end block never move, so they are only drawn once per level
	void drawBoard() {
		int m = LEVELS[lvl][0];
		board = new BufferedImage(WINW * SCALE, mapH * SIZE * SCALE, BufferedImage.TYPE_INT_RGB);
		Graphics2D b = board.createGraphics();
		b.scale(SCALE, SCALE);
		b.setColor(BACK[m]);
		b.fillRect(0, 0, WINW, mapH * SIZE);
		b.setColor(WALL[m]);
		for (int i = 0; i < mapH; i++) {
			for (int j = 0; j < mapW; j++) {
				if (map()[j][i] == 1) b.fillRect(j * SIZE, i * SIZE, SIZE, SIZE);
			}
		}
		b.setColor(END);
		b.fillRect(LEVELS[lvl][3] * SIZE, LEVELS[lvl][4] * SIZE, SIZE, SIZE);
		b.dispose();
	}

	void drawGame() {
		int m = LEVELS[lvl][0];
		g.drawImage(board, 0, BAR, WINW, mapH * SIZE, null);

		//ball
		g.setComposite(AlphaComposite.getInstance(AlphaComposite.SRC_OVER, Math.max(0, ballFade)));
		g.setColor(player.c);
		g.fillOval((int) Math.round(ballX * SIZE) + 1, BAR + (int) Math.round(ballY * SIZE) + 1, player.size, player.size);
		g.setComposite(AlphaComposite.SrcOver);

		//bar with the level, moves and two buttons
		g.setColor(mix(BACK[m], WALL[m], 0.28));
		g.fillRect(0, 0, WINW, BAR);
		g.setColor(DARK[m]);
		text("Level " + (lvl + 1), 20, 60, 35, false);
		String count = "Moves " + moves;
		g.setFont(font(20));
		text(count, 20, WINW - 60 - g.getFontMetrics().stringWidth(count), 35, false);
		g.setColor(WALL[m]);
		g.fillRect(toLevels.x, toLevels.y, toLevels.width, toLevels.height);
		g.fillRect(restart.x, restart.y, restart.width, restart.height);
		g.setColor(Color.WHITE);
		for (int i = 0; i < 4; i++) g.fillRect(toLevels.x + 9 + i % 2 * 10, toLevels.y + 9 + i / 2 * 10, 8, 8);
		int cx = restart.x + 18, cy = restart.y + 18;
		g.setStroke(new BasicStroke(3));
		g.drawArc(cx - 8, cy - 8, 16, 16, 40, -290);
		Path2D tip = new Path2D.Double();
		tip.moveTo(cx + 1, cy - 3); tip.lineTo(cx + 10, cy - 3); tip.lineTo(cx + 10, cy - 12);
		tip.closePath();
		g.fill(tip);

		//message
		if (note.length() > 0 && screen == PLAYING) {
			g.setFont(font(16));
			int w = g.getFontMetrics().stringWidth(note) + 32;
			g.setColor(DARK[m]);
			g.fillRect((WINW - w) / 2, 380, w, 42);
			g.setColor(Color.WHITE);
			text(note, 16, WINW / 2, 407, true);
		}
	}

	void drawWin() {
		int m = LEVELS[lvl][0];
		boolean last = lvl == LEVELS.length - 1;
		g.setColor(WALL[m]);
		g.fillRect(26, 206, 322, 344);
		g.setColor(BACK[m]);
		g.fillRect(32, 212, 310, 332);
		g.setColor(DARK[m]);
		text("Level " + (lvl + 1) + " complete", 24, WINW / 2, 254, true);

		//the message from the original game, over two lines if it needs them
		g.setFont(font(15));
		String line = "";
		int y = 284;
		for (String word : CHEERS[lvl].split(" ")) {
			if (g.getFontMetrics().stringWidth(line + word) > 262) {
				text(line.trim(), 15, WINW / 2, y, true);
				line = "";
				y += 20;
			}
			line += word + " ";
		}
		text(line.trim(), 15, WINW / 2, y, true);

		text("" + moves, 34, 117, 366, true);
		text("" + LEVELS[lvl][5], 34, 257, 366, true);
		text("Your moves", 14, 117, 390, true);
		text("Best possible", 14, 257, 390, true);

		g.setColor(WALL[m]);
		fill(next); fill(replay); fill(levels);
		if (last) g.fillRect(replay.x, replay.y, next.width, replay.height);
		g.setColor(Color.WHITE);
		text(last ? "All levels" : "Level " + (lvl + 2), 20, WINW / 2, 450, true);
		if (last) text("Replay", 18, WINW / 2, 508, true);
		else {
			text("Replay", 18, 117, 508, true);
			text("Levels", 18, 257, 508, true);
		}
	}

	void sleep(long ms) {
		try {
			Thread.sleep(ms);
		} catch (InterruptedException e) {}
	}

	void fill(Rectangle r) {
		g.fillRect(r.x, r.y, r.width, r.height);
	}

	Font font(int size) {
		return new Font("SansSerif", Font.BOLD, size);
	}

	void text(String s, int size, int x, int y, boolean centered) {
		g.setFont(font(size));
		g.drawString(s, centered ? x - g.getFontMetrics().stringWidth(s) / 2 : x, y);
	}

	Color mix(Color a, Color b, double t) {
		return new Color((int) (a.getRed() + (b.getRed() - a.getRed()) * t), (int) (a.getGreen() + (b.getGreen() - a.getGreen()) * t), (int) (a.getBlue() + (b.getBlue() - a.getBlue()) * t));
	}
}
