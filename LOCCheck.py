#!/usr/bin/python

import os, datetime, sys

class LOCChecker :
	def __init__(self, currentPath='') :
		if len(currentPath) == 0 : self.currentPath = os.path.abspath('./')
		else : self.currentPath = os.path.abspath(currentPath)
		
		self.startDate = self.getLastSaturday()
		self.endDate = datetime.datetime.now().strftime('%Y-%m-%dT%H:%M:%S')
		
		self.authorMapper = {
			'kaninmike@gmail.com' : 'kanin@ximplesoft.com',
			'k.piyawanno@gmail.com' : 'kittipong@ximplesoft.com',
			'gravypunk@gmail.com' : 'kittipong@ximplesoft.com',
			'kaweenunapple@gmail.com' : 'kawee@ximplesoft.com',
		}
		self.codeExtension = ['py', 'pyx', 'pxd', 'php', 'c', 'vala', 'java', 'swift', 'cs', 'cpp', 'html', 'css', 'js', 'text', 'sh', 'tpl', 'xml']
		
	def mapAuthor(self, author):
		return self.authorMapper.get(author, author).lower()

	def browse(self, isPull=True, isDetail=False, isCodeOnly=False) :
		self.isPull = isPull
		self.isDetail = isDetail
		self.isCodeOnly = isCodeOnly
		self.result = {}
		self.detail = {}
		self.checkFormatDate()
		os.chdir(self.currentPath)
		self.checkLOC()
		for i in os.listdir("./") :
			path = '%s/%s'%(self.currentPath, i)
			if os.path.isdir(path+"/.git") :
				os.chdir(path)
				if self.isPull :
					print("Pull Code @ ", path)
					os.system('git pull origin master')
				self.checkLOC()
				os.chdir(self.currentPath)
				
	def checkFormatDate(self):
		if len(self.startDate) <= 10 :
			self.startDate = self.startDate + 'T00:00:00'
		if len(self.endDate) <= 10 :
			self.endDate = self.endDate + 'T00:00:00'
	
	def printResult(self):
		self.printSummary()
		if self.isDetail : self.printDetail()
		
	def printSummary(self):
		print("\nCheck LOC between %s and %s @%s"%(self.startDate, self.endDate, self.currentPath))
		rowLine = "+------------------------------+---------------+---------------+---------------+"
		print(rowLine)
		print("|%s|%s|%s|%s|"%("Author".center(30), "Insert".center(15), "Delete".center(15), "Effort".center(15)))
		print(rowLine)
	
		just = lambda x : str(x).rjust(15)
	
		for k, v in self.result.items() :
			name = k if len(k) < 30 else k[:25]+' ...'
			print("|%s|%s|%s|%s|"%(name.ljust(30), just(v[0]), just(v[1]), just(v[0] + v[1])))
		print(rowLine)
	
	def printDetail(self) :
		rowLine = "+------------------------------+---------------+---------------+---------------+"
		for author, detail in self.detail.items() :
			print("\nAuthor : ", author)
			print(rowLine)
			print("|%s|%s|%s|%s|"%("File Type".center(30), "Insert".center(15), "Delete".center(15), "Effort".center(15)))
			print(rowLine)
			just = lambda x : str(x).rjust(15)
			positive, negative = 0, 0
			for k, v in detail.items() :
				isCode = not self.isCodeOnly or k in self.codeExtension
				if isCode :
					name = k if len(k) < 30 else k[:25]+' ...'
					print("|%s|%s|%s|%s|"%(name.ljust(30), just(v[0]), just(v[1]), just(v[0] + v[1])))
					positive, negative = positive+v[0], negative+v[1]
			print(rowLine)
			v = self.result[author]
			if self.isCodeOnly :
				print("|%s|%s|%s|%s|"%("Total (Code Only)".ljust(30), just(positive), just(negative), just(positive + negative)))
			print("|%s|%s|%s|%s|"%("Total (All)".ljust(30), just(v[0]), just(v[1]), just(v[0] + v[1])))
			print(rowLine)
			
	def checkLOC(self) :
		self.checkLine()
		if self.isDetail : self.checkDetail()
		
	def checkDetail(self):
		for i in self.getAuthor() :
			command = "git log --author='%s' --stat --since='%s' --until='%s'"%(i, self.startDate, self.endDate)
			print(command)
			i = self.mapAuthor(i)
			self.processStat(i, os.popen(command).read())
	
	def checkLine(self):
		for i in self.getAuthor() :
			command = "git log --author='%s' --oneline --shortstat --since='%s' --until='%s'"%(i, self.startDate, self.endDate)
			stat = os.popen(command).read()
			insert = self.getInsertion(stat)
			delete = self.getDeletion(stat)
			i = self.mapAuthor(i)
			if i not in self.result : self.result[i] = insert, delete
			else : self.result[i] = self.result[i][0] + insert, self.result[i][1] + delete
	
	def getAuthor(self) :
		command = "git log --format='%%aE' --since='%s' --until='%s' | sort -u"%(self.startDate, self.endDate)
		return [i for i in os.popen(command).read().split('\n') if len(i)]

	def processStat(self, author, stat) :
		for line in stat.split('\n') :
			if '|' in line and '~' not in line:
				extension, positive, negative = self.extractLine(line)
				isCode = not self.isCodeOnly or extension in self.codeExtension
				if isCode :
					if author not in self.detail :
						self.detail[author] = {}
					if extension not in self.detail[author] :
						self.detail[author][extension] = (positive, negative)
					else :
						value = self.detail[author][extension]
						self.detail[author][extension] = value[0]+positive, value[1]+negative
				
	def extractLine(self, line) :
		name, count = tuple([i.strip() for i in line.split('|')])
		extension = name.split('.')[-1].replace('"', '')
		isCode = not self.isCodeOnly or extension in self.codeExtension
		if len(count.split(' ')) >= 2 and 'Bin' not in line and isCode:
			line, ratio = tuple(count.split(' ')[:2])
			line = int(line)
			positive = ratio.count('+')
			negative = ratio.count('-')
			total = positive+negative
			if positive == 0 : positive, negative = 0, line
			elif negative == 0 : positive, negative = line, 0
			else : positive, negative = line*positive/total, line*negative/total
			return extension, positive, negative
		else :
			return extension, 0, 0

	def getInsertion(self, stat) :
		return self.extractStat(stat, 'insertions(+)')

	def getDeletion(self, stat) :
		return self.extractStat(stat, 'deletions(-)')

	def extractStat(self, stat, keyword) :
		n = 0
		for i in stat.split(keyword)[:-1] :
			try :
				n += int(i.strip().split(',')[-1])
			except :
				print('Error : ', i)
		return n
		
	def getLastSaturday(self) :
		today = datetime.datetime.now()
		lastSaturday = today - datetime.timedelta(days=7) #datetime.timedelta(days=today.weekday())+datetime.timedelta(days=5, weeks=-1)
		return lastSaturday.strftime('%Y-%m-%dT00:00:00')
	
if __name__ == '__main__' :
	try :
		if '-c' in sys.argv : path = sys.argv[sys.argv.index('-c') + 1]
		else : path = ''
	except :
		path = ''
	
	checker = LOCChecker(path)
		
	try : 
		if '-s' in sys.argv : checker.startDate = sys.argv[sys.argv.index('-s') + 1]
	except : pass	
	try : 
		if '-u' in sys.argv : checker.endDate = sys.argv[sys.argv.index('-u') + 1]
	except : pass

	checker.browse('-p' in sys.argv, '-d' in sys.argv, '-t' in sys.argv)
	checker.printResult()
