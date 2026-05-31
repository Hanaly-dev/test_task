from django.db import models
from filer.fields.image import FilerImageField

class SliderImage(models.Model):
    title = models.CharField("Название", max_length=255)
    image = FilerImageField(verbose_name="Изображение", on_delete=models.CASCADE)
    order = models.PositiveIntegerField("Порядок", default=0, blank=False, null=False)

    class Meta:
        ordering = ['order']
        verbose_name = "Слайд"
        verbose_name_plural = "Слайды"

    def __str__(self):
        return self.title
